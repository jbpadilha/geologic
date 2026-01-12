import React, { useEffect, useState } from 'react';
import { FilterState } from '../../../types/filter-types';
import { useDebounce } from "../../../hooks/useDebounce";

interface ImagesFiltersProps {
  filters: FilterState;
  onUpdate: (key: keyof FilterState, value: string | number) => void;
  onRemoveTag: (id: number) => void;
  onReset: () => void;
}

const ImagesFilters = ({ filters, onUpdate, onRemoveTag, onReset }: ImagesFiltersProps) => {

  const [localInputs, setLocalInputs] = useState({
    minSizeMB: filters.minSizeMB,
    maxSizeMB: filters.maxSizeMB,
    minWidth: filters.minWidth,
    maxWidth: filters.maxWidth,
    minHeight: filters.minHeight,
    maxHeight: filters.maxHeight,
  });

  const debouncedInputs = useDebounce(localInputs, 400);

  useEffect(() => {
    (Object.keys(debouncedInputs) as Array<keyof typeof debouncedInputs>).forEach((key) => {
       if (debouncedInputs[key] !== filters[key]) {
         onUpdate(key, debouncedInputs[key]);
       }
    });
  }, [debouncedInputs]); 

  useEffect(() => {
    setLocalInputs({
        minSizeMB: filters.minSizeMB,
        maxSizeMB: filters.maxSizeMB,
        minWidth: filters.minWidth,
        maxWidth: filters.maxWidth,
        minHeight: filters.minHeight,
        maxHeight: filters.maxHeight,
    });
  }, [filters]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof FilterState) => {
    const val = e.target.value;
    const newValue = val === '' ? '' : Number(val);
    setLocalInputs(prev => ({
        ...prev,
        [field]: newValue
    }));
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Refine Results</h5>
        <button className="btn btn-link text-decoration-none btn-sm" onClick={onReset}>
            Clear All
        </button>
      </div>
      <div className="card-body">
        <div className="mb-4">
          <label className="form-label small text-muted fw-bold">Active Tags</label>
          <div className="min-h-tags p-2 border rounded bg-light d-flex flex-wrap gap-2">
            {filters.selectedTags.length === 0 ? (
                <span className="text-muted small fst-italic">Click a tag on any image to filter...</span>
            ) : (
                filters.selectedTags.map(tag => (
                  <span key={tag.id} className="badge bg-primary d-flex align-items-center">
                    {tag.name}
                    <button 
                       type="button" 
                       className="btn-close btn-close-white ms-2" 
                       style={{ fontSize: '0.5em' }}
                       onClick={() => onRemoveTag(tag.id)}
                    ></button>
                  </span>
                ))
            )}
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label small text-muted fw-bold">File Size (MB)</label>
          <div className="input-group input-group-sm">
            <input type="number" className="form-control" placeholder="Min" 
                   value={localInputs.minSizeMB} onChange={e => handleChange(e, 'minSizeMB')} />
            <span className="input-group-text">-</span>
            <input type="number" className="form-control" placeholder="Max" 
                   value={localInputs.maxSizeMB} onChange={e => handleChange(e, 'maxSizeMB')} />
          </div>
        </div>
        <div className="mb-2">
           <label className="form-label small text-muted fw-bold">Dimensions (Width x Height) px</label>
           <div className="input-group input-group-sm mb-2">
             <span className="input-group-text" style={{ width: '60px' }}>W</span>
             <input type="number" className="form-control" placeholder="Min" 
                   value={localInputs.minWidth} onChange={e => handleChange(e, 'minWidth')} />
             <input type="number" className="form-control" placeholder="Max" 
                   value={localInputs.maxWidth} onChange={e => handleChange(e, 'maxWidth')} />
           </div>
           <div className="input-group input-group-sm">
             <span className="input-group-text" style={{ width: '60px' }}>H</span>
             <input type="number" className="form-control" placeholder="Min" 
                   value={localInputs.minHeight} onChange={e => handleChange(e, 'minHeight')} />
             <input type="number" className="form-control" placeholder="Max" 
                   value={localInputs.maxHeight} onChange={e => handleChange(e, 'maxHeight')} />
           </div>
        </div>

      </div>
    </div>
  );
};

export default React.memo(ImagesFilters);