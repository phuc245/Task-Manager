import React from "react";

const FilterBar = ({ statusFilter, setStatusFilter }) => {
  const handleFilterChange = (e) => {
    setStatusFilter(e.target.value);
  };

  return (
    <div className="filter-bar">
      <label htmlFor="status-filter">Lọc theo trạng thái:</label>
      <select id="status-filter" value={statusFilter} onChange={handleFilterChange}>
        <option value="ALL">Tất cả</option>
        <option value="CHƯA LÀM">Chưa làm</option>
        <option value="ĐANG LÀM">Đang làm</option>
        <option value="ĐÃ XONG">Đã xong</option>
      </select>
    </div>
  );
};

export default FilterBar;