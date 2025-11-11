import jsep from "jsep";

// Allowed identifiers (user-facing) and mapping to device keys
const ALLOWED_NAMES = { Vf: "Vf", Ir: "Ir600V", Vb: "Vbr" };

// Configure jsep to reject functions, member access, etc.
jsep.removeAllBinaryOps(); // optional: start clean, then add allowed ops
jsep.addBinaryOp("<", 10);
jsep.addBinaryOp("<=", 10);
jsep.addBinaryOp(">", 10);
jsep.addBinaryOp(">=", 10);
jsep.addBinaryOp("==", 10);
jsep.addBinaryOp("!=", 10);
jsep.addBinaryOp("and", 5); // we'll treat as &&
jsep.addBinaryOp("or", 4);  // we'll treat as ||

/**
 * Evaluate a bin formula against a device's parameters.
 * @param {string} formula - The formula string (e.g., "1.0 < Vf < 1.3 and Ir <= 1e-6")
 * @param {Object} dev - Device object with Vf, Ir600V, Vbr fields
 * @throws {Error} - If invalid syntax, disallowed identifier, or missing field
 * @returns {boolean}
 */
export function evaluateFormula(formula: string, dev : Map<string, number>) 
{
  let ast : jsep.Expression;
  try {
    ast = jsep(formula);
  } catch (e: any) {
    throw new Error(`Syntax error: ${e.message}`);
  }

  function evalNode(node: jsep.Expression) {
    switch (node.type) {
      case "BinaryExpression":
      {
        const left = evalNode(node.left);
        const right = evalNode(node.right);
        switch (node.operator)
        {
          case "<": return left < right;
          case "<=": return left <= right;
          case ">": return left > right;
          case ">=": return left >= right;
          case "==": return left == right;
          case "!=": return left != right;
          case "and": return Boolean(left) && Boolean(right);
          case "or": return Boolean(left) || Boolean(right);
          default:
            throw new Error(`Unsupported operator: ${node.operator}`);
        }
      }
      case "LogicalExpression":
      {
        const left = evalNode(node.left);
        if (node.operator === "&&") return left && evalNode(node.right);
        if (node.operator === "||") return left || evalNode(node.right);
        throw new Error(`Unsupported logical operator: ${node.operator}`);
      }
      case "Identifier": 
      {
        if (!(node.name in ALLOWED_NAMES)) {
          throw new Error(`Use of name '${node.name}' not allowed`);
        }
        const fieldKey = ALLOWED_NAMES[node.name];
        const val = dev[fieldKey];
        if (val === undefined || val === null) {
          throw new Error(`Missing field: ${fieldKey}`);
        }
        return val;
      }
      case "Literal":
        return node.value;
      case "UnaryExpression":
      {
        const arg = evalNode(node.argument);
        switch (node.operator) {
          case "+": return +arg;
          case "-": return -arg;
          case "!": return !arg;
          default:
            throw new Error(`Unsupported unary operator: ${node.operator}`);
        }
      }
      default:
        throw new Error(`Unsupported expression type: ${node.type}`);
    }
  }

  return Boolean(evalNode(ast));
}
