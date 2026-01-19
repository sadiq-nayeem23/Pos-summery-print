
import React from 'react';
import { SummaryData } from '../types';

interface ReceiptProps {
  data: SummaryData | null;
  id?: string;
}

const Receipt: React.FC<ReceiptProps> = ({ data, id }) => {
  if (!data) return null;

  return (
    <div 
      id={id}
      className="bg-white p-4 shadow-sm border border-slate-200 mx-auto font-mono text-sm leading-tight text-black"
      style={{ width: '80mm', minHeight: '100px' }}
    >
      <div className="text-center mb-4">
        <h1 className="text-xl font-bold uppercase tracking-widest">{data.title}</h1>
        <p className="text-xs text-slate-600 mt-1">*** SUMMARY RECEIPT ***</p>
      </div>

      <div className="border-t border-dashed border-black my-2"></div>
      
      <div className="flex justify-between text-[10px] mb-2">
        <span>DATE: {data.timestamp.split(',')[0]}</span>
        <span>TIME: {data.timestamp.split(',')[1]}</span>
      </div>

      <div className="border-t border-dashed border-black mb-4"></div>

      <div className="whitespace-pre-wrap break-words">
        {data.content}
      </div>

      <div className="border-t border-dashed border-black mt-6 mb-2"></div>
      
      <div className="text-[10px] space-y-1">
        <div className="flex justify-between">
          <span>ORIGINAL CHARS:</span>
          <span>{data.originalLength}</span>
        </div>
        <div className="flex justify-between">
          <span>SUMMARY CHARS:</span>
          <span>{data.summaryLength}</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>COMPRESSION:</span>
          <span>{Math.round((1 - data.summaryLength / data.originalLength) * 100)}%</span>
        </div>
      </div>

      <div className="border-t border-dashed border-black my-4"></div>

      <div className="text-center">
        <p className="text-xs uppercase italic">Thank you for reading!</p>
        <div className="mt-4 flex justify-center opacity-80">
          <div className="h-8 w-32 bg-black flex items-center justify-center text-white text-[8px]">
            || ||| | || ||| || | ||
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
