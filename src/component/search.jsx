 


import React, { useState } from "react";

const Dropdown = ({ label, options, value, onChange }) => (
    <div className="flex flex-col gap-1  w-44">
        <label className="text-lg text-white-1">{label}</label>
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-black-3 text-white-1 rounded-lg px-3 py-2 outline-none"
        >
            {options.map((opt, i) => (
                <option key={i} value={opt.value}>{opt.label}</option>
            ))}
        </select>
    </div>
);

export default function Filters() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("newest");
    const [page, setPage] = useState("25");

    const applyFilters = () => {
        console.log({ search, status, sort, page });
    };

    return (
        <div className="w-full bg-black-1 p-2 rounded-xl flex flex-wrap items-end gap-4 justify-between">

            <div className="w-full max-w-xs flex flex-col gap-1">
                <label className="text-lg text-white-1">Filters</label>
                <input
                    type="text"
                    placeholder="Search by email, name, or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-black-3 text-white-1  text-lg rounded-lg px-3 py-2 w-full outline-none"
                />
            </div>
            <div className="flex  gap-2 items-end ">
                <Dropdown
                    label="Status"
                    value={status}
                    onChange={setStatus}
                    options={[
                        { label: "All Users", value: "all" },
                        { label: "Active", value: "active" },
                        { label: "Inactive", value: "inactive" },
                    ]}
                />
                <Dropdown
                    label="Sort By"
                    value={sort}
                    onChange={setSort}
                    options={[
                        { label: "Newest First", value: "newest" },
                        { label: "Oldest First", value: "oldest" },
                    ]}
                />
                <Dropdown
                    label="Page"
                    value={page}
                    onChange={setPage}
                    options={[
                        { label: "25", value: "25" },
                        { label: "50", value: "50" },
                        { label: "100", value: "100" },
                    ]}
                />
                <button
                    onClick={applyFilters}
                    className="bg-blue-3 text-white-1   px-5 py-2 rounded-lg"
                >
                    Apply Filters
                </button>
            </div>

        </div>
    );
}
