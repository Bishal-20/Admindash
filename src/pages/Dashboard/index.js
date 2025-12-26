import DashboardBox from './components/dashboardBox';
import CustomTooltip from '../../components/customTooltip';
import React, { useContext, useEffect } from 'react';
import { FaUserCircle } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { LiaStarSolid } from "react-icons/lia";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import  Button  from "@mui/material/Button";
import HistoryIcon from '@mui/icons-material/History';
import { HiDotsVertical } from "react-icons/hi";
import { useState } from "react";
import {
  LineChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import { FaEye } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Rating from '@mui/material/Rating';
import Pagination from '@mui/material/Pagination';
import { MyContext } from '../../App';


const data = [
  { name: "Jan", value: 4000},
  { name: "Feb", value: 3000},
  { name: "Mar", value: 5000},
  { name: "Apr", value: 2000},
  { name: "May", value: 3578},
];

const Dashboard=()=>{
  const [anchorEl, setAnchorEl] = useState(null);
  const [showBy, setshowBy] = useState('');
  const [catBy, setCatBy] = useState('');
  const [brandBy, setBrandBy] = useState('');
  const [searchBy, setSearchBy] = useState('');
  const [value, setValue] =useState(2.5);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const options = [
    'Last Day',   
    'Last Week',
    'Last Month',
    'Last Year',
    ];

    const ITEM_HEIGHT = 48;

    const context = useContext(MyContext);

    useEffect(() => {
      context.setIsHideSidebarAndHeader(false);

      window.scrollTo(0, 0);
    },[]);

    return (
        <>
          <div className="right-content w-100">
            <div className="row dashboardBoxWrapperRow">
              <div className="col-md-8">
                <div className="dashboardBoxWrapper">
                  <DashboardBox color={["#1da256" ,"#48d483"]} icon={<FaUserCircle/>} grow={true}/>
                  <DashboardBox color={["#c012e2" ,"#eb64fe"]} icon={<FaCartPlus />}/>
                  <DashboardBox color={["#2c78e5" ,"#60aff5"]} icon={<FaShoppingBag />}/>
                  <DashboardBox color={["#e1950e" ,"#f3cd29"]} icon={<LiaStarSolid />} grow={true}/>
                </div>
              </div>

              <div className="col-md-4 topPart2">
                <div className="box graphBox">
                  <div className="d-flex align-items-center w-100 bottomEle">
                    <h4 className="text-white mb-0">Total Sales</h4>
                    <div className="ml-auto">
                        <Button className="ml-auto toggleIcon" onClick={handleClick}><HiDotsVertical /></Button>
                        <Menu
                            id="long-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            slotProps={{
                            paper: {
                                style: {
                                maxHeight: ITEM_HEIGHT * 4.5,
                                width: '20ch',
                                },
                            },
                            list: {
                                'aria-labelledby': 'long-button',
                            },
                            }}
                        >
                            {options.map((option) => (
                            <MenuItem key={option} selected={option === 'Last Day'} onClick={handleClose}>
                               <HistoryIcon /> &nbsp; {option}
                            </MenuItem>
                            ))}
                        </Menu>
                    </div>
                  </div>

                  <h3 className='text-white font-weight-bold'>$3,787,681.00</h3>
                  <p>$3,578.90 in last month</p>
                  <div className="chartContainer fullChart">
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="areaFade" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                        </linearGradient>
                      </defs>
                      <Tooltip
                        cursor={false}
                        content={<CustomTooltip />}
                      />


                      <CartesianGrid
                        stroke="rgba(255,255,255,1)"
                        strokeDasharray="2 6"
                      />

                      <Area
                        type="monotone"
                        dataKey="value"
                        fill="rgba(255,255,255,0.3)"
                        stroke="none"
                      />

                      <XAxis tickFormatter={() => ''} axisLine={false} tickLine={false} height={0}/>
                      <YAxis tickFormatter={() => ''} axisLine={false} tickLine={false} width={0}/>

                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="rgba(255,255,255,0.75)"
                        strokeWidth={4}
                        dot={false}
                        activeDot={{ r: 6, fill: "#fff" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                </div>
              </div>
            </div>

            <div className='card shadow border-0 p-3 mt-4'>
              <h3 className='hd'>Best Selling Products</h3>
              <div className='row cardfilters'>
                <div className='col-md-3'>
                  <h4>Show By</h4>
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small" className='w-100'>
                  <Select
                    value={showBy}
                    onChange={(e)=>setshowBy(e.target.value)}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Without label' }}
                    className='w-100'
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                  </FormControl>
                </div>
                <div className='col-md-3'>
                  <h4>Brand By</h4>
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small" className='w-100'>
                  <Select
                    value={brandBy}
                    onChange={(e)=>setBrandBy(e.target.value)}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Without label' }}
                    className='w-100'
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                  </FormControl>
                </div>
                <div className='col-md-3'>
                  <h4>Category By</h4>
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small" className='w-100'>
                  <Select
                    value={catBy}
                    onChange={(e)=>setCatBy(e.target.value)}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Without label' }}
                    className='w-100'
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                  </FormControl>
                </div>
                <div className='col-md-3'>
                  <h4>Search By</h4>
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small" className='w-100'>
                  <Select
                    value={searchBy}
                    onChange={(e)=>setSearchBy(e.target.value)}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Without label' }}
                    className='w-100'
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    <MenuItem value={10}>Ten</MenuItem>
                    <MenuItem value={20}>Twenty</MenuItem>
                    <MenuItem value={30}>Thirty</MenuItem>
                  </Select>
                  </FormControl>
                </div>
              </div>

              <div className='table-responsive mt-3'>
                <table className='table table-bordered v-align'>
                  <thead className='thead-dark'>
                    <tr>
                      <th>UID</th>
                      <th>PRODUCT</th>
                      <th>CATEGORY</th>
                      <th>BRAND</th>
                      <th>PRICE</th>
                      <th>STOCK</th>
                      <th>RATING</th>
                      <th>ORDER</th>
                      <th>SALES</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>

                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>#1</td>
                      <td>
                        <div className='d-flex productBox align-items-center'>
                          <div className='imgWrapper'>
                            <img src='https://mironcoder-hotash-react.netlify.app/images/product/01.webp' className='w-100' alt=""/>
                          </div>
                          <div className='info'>
                           <h6>Tops and Skirts set for female..</h6>
                           <p>lorem ipsum nfnfgs nfhs fnehs hfhjfbn ehhsswh nfhunrhh</p>
                          </div>
                        </div>
                      </td>
                      <td>Women</td>
                      <td>richman</td>
                      <td>
                        <del className='oldPrice'>$21.00</del>
                        <span className='newPrice text-danger'>$15.00</span>
                      </td>
                      <td>30</td>
                      <td><Rating name="read-only" value={value} readOnly precision={0.5}/></td>
                      <td>380</td>
                      <td>$38k</td>
                      <td>
                        <div className='actions d-flex align-items-center'>
                          <Button className='secondary' color='secondary'><FaEye /></Button>
                          <Button className='success' color='success'><FaPencilAlt /></Button>
                          <Button className='error' color='error'><MdDelete /></Button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className='d-flex tableFooter'>
                  <p>showing <b>12</b> of <b>60</b> results</p>
                  <Pagination count={10} color="primary" className='pagination' showFirstButton showLastButton/>
                </div>
              </div>
            </div>
          </div>
        </>
    )
}

export default Dashboard;