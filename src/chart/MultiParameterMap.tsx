import * as d3 from "d3"; // we will need d3.js
import { useEffect, useMemo, useRef, useState } from 'react';
import Overlay from "../components/Overlay.js";
import BinningData_Table from "./BinningData2_Table";
import { getBin} from "../utils/binning";
import { BinType } from "../types/binning";
import { ParameterMapData } from "../types/ParameterMapData";

const MARGIN = { top: 10, right: 10, bottom: 30, left: 30 };

type MultiParameterMapProps = {
  width: number;
  height: number;
  data: ParameterMapData; // x, y, param, value
  bins: BinType[];
  setBins: (bins: BinType[]) => void;
};

export const MultiParameterMap = ({ width, height, data, bins, setBins }: MultiParameterMapProps) => {
    console.info("draw multi parameter heat map");
    // console.info(data)
    if(data == null || data.size < 1)
    {
      console.info("aborting : no data to draw multi parameter heat map");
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
        return [...yValues].map(y => y.toString());
    }, [data]);

    // groups
    const allXGroups = useMemo(() => [...new Set(data.keys())].map(x => x.toString()), [data]);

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

          context.fillStyle = getBin(cell, bins).color;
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
