import jsep from "jsep";

// Configure jsep to reject functions, member access, etc.
jsep.removeAllBinaryOps(); // optional: start clean, then add allowed ops
jsep.addBinaryOp("<", 10);
jsep.addBinaryOp("<=", 10);
jsep.addBinaryOp(">", 10);
jsep.addBinaryOp(">=", 10);
jsep.addBinaryOp("==", 10);
jsep.addBinaryOp("!=", 10);
jsep.addBinaryOp("and", 5); // we'll treat as &&
jsep.addBinaryOp("&&", 5); // we'll treat as &&
jsep.addBinaryOp("or", 4);  // we'll treat as ||
jsep.addBinaryOp("||", 4);  // we'll treat as ||

function evalBinary(node: jsep.BinaryExpression, device_parameters : Map<string, number>) : Boolean | null
{
  const left = evalNode(node.left, device_parameters) as number | null;
  const right = evalNode(node.right, device_parameters) as number | null;
  if (left === null || right === null)
  {
    return null;
  }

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
    case "&&": return Boolean(left) && Boolean(right);
    case "||": return Boolean(left) || Boolean(right);
    default:
      throw new Error(`Unsupported operator: ${node.operator}`);
  }
}

function evalIdentifier(node: jsep.Identifier, device_parameters : Map<string, number>) : number | null
{
  if (!device_parameters.has(node.name))
  {
    return null;
  }

  const val : number = device_parameters.get(node.name)!;
  if (val === undefined || val === null)
  {
    return null;
  }

  return val;
}

function evalUnary(node: jsep.UnaryExpression, device_parameters : Map<string, number>) : number | Boolean | null
{
  const value = evalNode(node.argument, device_parameters) as number | Boolean | null;
  if (value === null)
  {
    return null;
  }

  switch (node.operator)
  {
    case "+": return +value;
    case "-": return -value;
    case "!": return !value;
    default:
      throw new Error(`Unsupported unary operator: ${node.operator}`);
  }
}

function evalNode(
  node: jsep.Expression, 
  device_parameters : Map<string, number>) : 
  number | Boolean | null
{
  switch (node.type) 
  {
    case "BinaryExpression":
      return evalBinary(node as jsep.BinaryExpression, device_parameters);
    case "Identifier": 
      return evalIdentifier(node as jsep.Identifier, device_parameters); 
    case "Literal":
      return node.value as number | Boolean | null;
    case "UnaryExpression":
      return evalUnary(node as jsep.UnaryExpression, device_parameters);
    default:
      throw new Error(`Unsupported expression type: ${node.type}`);
  }
}

/**
 * Evaluate a bin formula against a device's parameters.
 * @param {string} formula - The formula string (e.g., "1.0 < Vf < 1.3 and Ir <= 1e-6")
 * @param {Object} device_parameters - Device object with Vf, Ir600V, Vbr fields
 * @throws {Error} - If invalid syntax, disallowed identifier, or missing field
 * @returns {boolean}
 */
export function evaluateFormula(formula: string, device_parameters : Map<string, number>)  : Boolean
{
  let expression : jsep.Expression;
  try 
  {
    expression = jsep(formula);    
  } 
  catch (e: any) 
  {
    throw new Error(`Syntax error: ${e.message}`);
  }
  
  return Boolean(evalNode(expression, device_parameters));
}
