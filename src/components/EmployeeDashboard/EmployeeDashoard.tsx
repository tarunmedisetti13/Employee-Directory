import { useState } from 'react';
import './EmployeeDashboard.scss';
import { IoMdContact } from 'react-icons/io';
import Input from '../Common/Input/Input';
import { IoSearch } from 'react-icons/io5';

const EmployeeDashoard = () => {

    const [employees, setEmployees] = useState();
    const [searchValue, setSearchValue] = useState("");
    const alphabets = [];

    for (let i = 0; i < 26; i++) {
        alphabets.push(String.fromCharCode(65 + i));
    }

    return (
        <div id='employee-dashboard' className='d-flex justify-content-between'>
            <div id='employee-filters-sidebar' className=''>
                <ul id='departments-list' className='ps-0 filter-group'>
                    <strong>Departments</strong>
                    <li>IT</li>
                    <li>Human Resources</li>
                    <li>MD</li>
                    <li>Sales</li>
                </ul>
                <ul id='offices-list' className='ps-0 filter-group'>
                    <strong>Offices</strong>
                    <li>Seattle</li>
                    <li>India</li>
                </ul>
                <ul id='job-titles-list' className='ps-0 filter-group'>
                    <strong>Job Titles</strong>
                    <li>SharePoint Practice Head</li>
                    <li>.Net Development Lead</li>
                    <li>Recruiting Expert</li>
                    <li>Bi Developer</li>
                    <li>Business Analyst</li>
                </ul>
            </div>
            <div>
                <div id='employee-controls-bar'>
                    <ul className='d-flex align-items-center p-0' id='alphabet-list'>
                        <li><IoMdContact id='employee-icon' /></li>

                        {alphabets.map((alphabet, index) => (
                            <li key={index}>{alphabet}</li>
                        ))}

                    </ul>
                    <div className='d-flex align-items-strech justify-content-between'>
                        <div id='search-container' className='d-flex align-items-center gap-2'>
                            <div className='d-flex '>
                                <p className='mb-0 pe-2'>Search</p>
                                <div className='border'>
                                    {/* {!searchValue && <IoSearch />} */}
                                    <Input type='text' id='search' className='border-0' placeholder='Enter any keyword' value={searchValue} onChange={(e)=>setSearchValue(e.target.value)}/>
                                </div>

                            </div>
                            <button className='ms-3 px-4 border-0 h-100' id='clear-btn'>Clear</button>
                        </div>

                        <div className='d-flex align-items-center filter-dropdown-container'>
                            <p className='px-2 mb-0'>Filter by</p>
                            <div className='border filter-dropdown'>Preferred Name</div>
                        </div>
                        <button id='add-employee-btn' className='border-0 px-2 py-1'>Add Employee</button>
                    </div>
                    <small id='filter-note'><strong>Note:</strong> Please use the advanced fitler options to refine your results.</small>
                </div>
                <div id='employee-grid' className='border w-100'>

                </div>
            </div>
        </div>
    )
}

export default EmployeeDashoard