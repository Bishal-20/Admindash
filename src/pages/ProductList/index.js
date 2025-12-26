import DashboardBox from '../Dashboard/components/dashboardBox';
import { useState } from "react";
import  Button  from "@mui/material/Button";
import { Link } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import Rating from '@mui/material/Rating';
import Pagination from '@mui/material/Pagination';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import HomeIcon from '@mui/icons-material/Home';
import { emphasize, styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';

const ProductList=() => {
    const [showBy, setshowBy] = useState('');
    const [catBy, setCatBy] = useState('');
    const [brandBy, setBrandBy] = useState('');
    const [searchBy, setSearchBy] = useState('');
    const [value, setValue] =useState(2.5);
    const StyledBreadcrumb = styled(Chip)(({ theme }) => {
    return {
        backgroundColor: theme.palette.grey[100],
        height: theme.spacing(3),
        color: (theme.vars || theme).palette.text.primary,
        fontWeight: theme.typography.fontWeightRegular,
        '&:hover, &:focus': {
        backgroundColor: emphasize(theme.palette.grey[100], 0.06),
        ...theme.applyStyles('dark', {
            backgroundColor: emphasize(theme.palette.grey[800], 0.06),
        }),
        },
        '&:active': {
        boxShadow: theme.shadows[1],
        backgroundColor: emphasize(theme.palette.grey[100], 0.12),
        ...theme.applyStyles('dark', {
            backgroundColor: emphasize(theme.palette.grey[800], 0.12),
        }),
        },
        ...theme.applyStyles('dark', {
        backgroundColor: theme.palette.grey[800],
        }),
    };
    });


    return (
            <div className='productContent w-100'>
                <div className='card shadow border-0 w-100  p-4 res-col'>
                    <h4>Product List</h4>
                    <nav className='breadcrumbs'>
                        <div role="presentation">
                            <Breadcrumbs aria-label="breadcrumb">
                                <StyledBreadcrumb
                                    component="a"
                                    href="/"
                                    label="Dashboard"
                                    className='breadcrumbs'
                                    icon={<HomeIcon fontSize="small" />}
                                />
                                <StyledBreadcrumb component="a" href="/product" label="Product" className='breadcrumbs'/>
                            </Breadcrumbs>
                        </div>
                    </nav>
                </div>
            <div className="dashboardBoxWrapper">
                  <DashboardBox color={["#1da256" ,"#48d483"]} icon={<FaUserCircle/>} grow={true}/>
                  <DashboardBox color={["#c012e2" ,"#eb64fe"]} icon={<FaCartPlus />}/>
                  <DashboardBox color={["#2c78e5" ,"#60aff5"]} icon={<FaShoppingBag />}/>
            </div>
             <div className='card shadow border-0 p-3 mt-4'>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
                            <img src='https://hotash-admin-dashboard.vercel.app/static/media/item-1.3af726aaf7f004fb8bcf.webp' className='w-100' alt=""/>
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
                          <Link to='/product/details'><Button className='secondary' color='secondary'><FaEye /></Button></Link>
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
       
    )
}

export default ProductList;