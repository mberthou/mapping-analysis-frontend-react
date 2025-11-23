import * as d3 from "d3"; // we will need d3.js
import { useEffect, useMemo, useRef, useState } from 'react';
import Overlay from "../components/Overlay";
import BinningData_Table from "./BinningData2_Table";
import { BinType } from "../utils/binning";
import { evaluateFormula } from "../utils/evaluateFormula";

const MARGIN = { top: 10, right: 10, bottom: 30, left: 30 };

type MultiParameterMapProps = {
  width: number;
  height: number;
  data: Map<number, Map<number, Map<string, number>>>; // x, y, param, value
};

function GetBin(cellData : Map<string, number>, ibins: BinType[]): {name:string, color:string}
{
  for (const bin of ibins)
  {
    try
    {
      if (evaluateFormula(bin.formula, cellData))
      {
        return {name : bin.name, color: bin.color || "#000000"};
      }
    }
    catch (err: any)
    {
      console.warn(`Bin ${bin.name} with formula ${bin.formula} error: ${err.message}`);
    }
  }

  return {name : "", color: "#000000"};
}

export const MultiParameterMap = ({ width, height, data }: MultiParameterMapProps) => {
    const [bins, setBins] = useState<BinType[]>([
        { id: 1, name: "Bin 1", formula: "p1 > 10", color: "#ff0000" },
        { id: 2, name: "Bin 2", formula: "p2 > 10", color: "#00ff00" },
    ]);

    console.info("draw heat map");
    // console.info(data)
    if(data == null || data.size < 1)
    {
      console.info("abort draw heat map");
      return null;
    }

    const canvasRef = useRef<HTMLCanvasElement>(null);

    const boundsWidth = width - MARGIN.right - MARGIN.left;
    const boundsHeight = height - MARGIN.top - MARGIN.bottom;

    const allYGroups = useMemo(() => {
        const yValues = new Set<number>();
        data.forEach(col => {
            col.forEach((_, yKey) => {
                yValues.add(yKey);
            });
        });
        return [...yValues].sort((a,b) => a-b).map(y => y.toString());
    }, [data]);

    // groups
    const allXGroups = useMemo(() => [...new Set(data.keys())].sort((a,b) => a-b).map(x => x.toString()), [data]);

    // x and y scales
    const xScale = useMemo(() => {
      return d3
        .scaleBand()
        .range([0, boundsWidth])
        .domain(allXGroups)
        .padding(0.01);
    }, [data, width]);

    const yScale = useMemo(() => {
      return d3
        .scaleBand()
        .range([boundsHeight, 0])
        .domain(allYGroups)
        .padding(0.01);
    }, [data, height]);

    const xLabels = allXGroups.map((name, i) => {
      const xPos = xScale(name) ?? 0;
      return (
        <text
          key={i}
          x={xPos + xScale.bandwidth() / 2}
          y={boundsHeight + 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={10}
        >
          {name}
        </text>
      );
    });

    const yLabels = allYGroups.map((name, i) => {
      const yPos = yScale(name) ?? 0;
      return (
        <text
          key={i}
          x={-5}
          y={yPos + yScale.bandwidth() / 2}
          textAnchor="end"
          dominantBaseline="middle"
          fontSize={10}
        >
          {name}
        </text>
      );
    });

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext('2d');
      if (!context) return;

      context.clearRect(0, 0, width, height);

      data.forEach((col, xKey) => {
        col.forEach((cell, yKey) => {
          const x = xScale(xKey.toString());
          const y = yScale(yKey.toString());
          if (x === undefined || y === undefined) return;

          context.fillStyle = GetBin(cell, bins).color;
          context.strokeStyle = 'white';
          context.lineWidth = 1;
          context.fillRect(
            x + MARGIN.left,
            y + MARGIN.top,
            xScale.bandwidth(),
            yScale.bandwidth()
          );
          context.strokeRect(
            x + MARGIN.left,
            y + MARGIN.top,
            xScale.bandwidth(),
            yScale.bandwidth()
          );
        });
      });
    }, [data, bins, width, height, xScale, yScale, allXGroups, allYGroups]);

    const [isOverlayOpen, setOverlayIsOpen] = useState(false);

    const toggleOverlay = () => {
      setOverlayIsOpen(!isOverlayOpen);
    };

    return (
      <div style={{ position: 'relative' }}>
        <svg width={width} height={height}>
          <g
            width={boundsWidth}
            height={boundsHeight}
            transform={`translate(${[MARGIN.left, MARGIN.top].join(',')})`}
          >
            {xLabels}
            {yLabels}
          </g>
        </svg>
        <div style={{ position: 'absolute', top: 0, left: 0 }}>
          <canvas ref={canvasRef} width={width} height={height} />
        </div>
        <button onClick={toggleOverlay}>Open</button>
        <Overlay isOpen={isOverlayOpen} onClose={toggleOverlay}>
          <BinningData_Table bins={bins} setBins={setBins} />
        </Overlay>
      </div>
    );
};
