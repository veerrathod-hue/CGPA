import React from 'react';
import { motion } from 'framer-motion';

interface ProgressChartProps {
    data: { label: string; value: number; isProjected?: boolean }[];
    maxValue?: number;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ data, maxValue = 10 }) => {
    const height = 180;
    const width = 500;
    const padding = 40;

    const points = data.map((d, i) => {
        const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
        const y = height - (d.value / maxValue) * (height - padding * 2) - padding;
        return `${x},${y}`;
    }).join(' ');

    // Find the index where projections start
    const projectionStartIndex = data.findIndex(d => d.isProjected);

    // Split points for separate rendering
    const actualPoints = projectionStartIndex === -1
        ? points
        : data.slice(0, projectionStartIndex + 1).map((d, i) => {
            const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
            const y = height - (d.value / maxValue) * (height - padding * 2) - padding;
            return `${x},${y}`;
        }).join(' ');

    const projectedPoints = projectionStartIndex === -1
        ? ""
        : data.slice(projectionStartIndex).map((d, i) => {
            const realIndex = i + projectionStartIndex;
            const x = (realIndex / (data.length - 1)) * (width - padding * 2) + padding;
            const y = height - (d.value / maxValue) * (height - padding * 2) - padding;
            return `${x},${y}`;
        }).join(' ');

    return (
        <div className="w-full bg-white rounded-[2.5rem] p-10 border border-navy/5 shadow-sm group overflow-hidden">
            <div className="flex justify-between items-end mb-12">
                <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-navy/30 block">Performance Trajectory</span>
                    <h4 className="text-xl font-serif italic text-navy">8-Semester Build</h4>
                </div>
                <div className="flex gap-2">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-navy/5 border border-navy/5">
                        <div className="w-2 h-2 rounded-full bg-navy" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-navy/40">Actual</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-sage/20 border border-sage/10">
                        <div className="w-2 h-2 rounded-full bg-sage shadow-[0_0_8px_rgba(197,216,170,0.8)]" />
                        <span className="text-[9px] font-bold uppercase tracking-widest text-navy/40">Projected</span>
                    </div>
                </div>
            </div>

            <div className="relative h-[180px] w-full">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                    {/* Background Grid */}
                    {[0, 2, 4, 6, 8, 10].map((val) => (
                        <g key={val}>
                            <line
                                x1={padding}
                                y1={height - (val / 10) * (height - padding * 2) - padding}
                                x2={width - padding}
                                y2={height - (val / 10) * (height - padding * 2) - padding}
                                stroke="#181e32"
                                strokeOpacity="0.03"
                                strokeWidth="1"
                            />
                            <text
                                x={padding - 15}
                                y={height - (val / 10) * (height - padding * 2) - padding + 4}
                                className="text-[9px] font-bold fill-navy/20 text-right font-sans"
                            >
                                {val}
                            </text>
                        </g>
                    ))}

                    {/* Actual Path */}
                    <motion.polyline
                        fill="none"
                        stroke="#181e32"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={actualPoints}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />

                    {/* Projected Path (Dashed) */}
                    {projectedPoints && (
                        <motion.polyline
                            fill="none"
                            stroke="#c5d8aa"
                            strokeWidth="4"
                            strokeDasharray="8 6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            points={projectedPoints}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                        />
                    )}

                    {/* Nodes */}
                    {data.map((d, i) => {
                        const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
                        const y = height - (d.value / maxValue) * (height - padding * 2) - padding;
                        const isProjected = d.isProjected;

                        return (
                            <g key={i}>
                                <motion.circle
                                    cx={x}
                                    cy={y}
                                    r={isProjected ? "5" : "7"}
                                    fill={isProjected ? "#ffffff" : "#181e32"}
                                    stroke={isProjected ? "#c5d8aa" : "none"}
                                    strokeWidth={isProjected ? "3" : "0"}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 1.2 + i * 0.1, type: 'spring' }}
                                    whileHover={{ scale: 1.4 }}
                                />
                                <text
                                    x={x}
                                    y={height - padding + 20}
                                    textAnchor="middle"
                                    className="text-[9px] font-bold fill-navy/40 uppercase tracking-tighter"
                                >
                                    {d.label}
                                </text>

                                <motion.g
                                    initial={{ opacity: 0, y: 5 }}
                                    whileHover={{ opacity: 1, y: 0 }}
                                    className="pointer-events-none"
                                >
                                    <rect
                                        x={x - 20} y={y - 35} width="40" height="22" rx="6"
                                        fill="#181e32"
                                    />
                                    <text
                                        x={x}
                                        y={y - 21}
                                        textAnchor="middle"
                                        className="text-[10px] font-bold fill-white"
                                    >
                                        {d.value.toFixed(1)}
                                    </text>
                                </motion.g>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

export default ProgressChart;
