import  Button  from "@mui/material/Button";
import { FaAngleRight } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";
import { FaProductHunt } from "react-icons/fa6";
import { FaCartArrowDown } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";
import { IoSettings } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useState } from "react";
import { RiLogoutCircleRFill } from "react-icons/ri";
import { useContext } from "react";
import { MyContext } from '../../App';

const Sidebar = () => {

    const [activeTab , setactiveTab]=useState(0);
    const[isToggleSubmenu , setIsToggleSubmenu]=useState(false);

    const context = useContext(MyContext);

    const isOpenSubmenu = (index) => {
      setactiveTab(index);
      setIsToggleSubmenu(!isToggleSubmenu);
    }
    return (
      <>
       <div className="sidebar">
        <ul>
            <li>
                <Link to="/">
                   <Button className={`w-100 ${activeTab===0 && isToggleSubmenu===true ? 'active' :''}`} onClick={()=>isOpenSubmenu(0)}><span className="icon"><MdDashboard /></span>Dashboard<span className="arrow"><FaAngleRight /></span></Button>
                </Link>
                
            </li>
            <li>
                
             <Button className={`w-100 ${activeTab===1 && isToggleSubmenu===true  ?  'active' :''}`} onClick={()=>isOpenSubmenu(1)}><span className="icon"><FaProductHunt /></span>Products<span className="arrow"><FaAngleRight /></span></Button>
             <div className={`submenuWrapper ${activeTab===1  && isToggleSubmenu===true  ? 'colapse' :'colapsed'}`}>
                <ul className="submenu">
                <li><Link to="/product">Product List</Link></li>
                <li><Link to="/product/details">Product View</Link></li>
                <li><Link to="/product/upload">Product Upload</Link></li>
                </ul>
             </div>   
            </li>
            <li>
                <Link>
                  <Button className={`w-100 ${activeTab===2 && isToggleSubmenu===true ? 'active' :''}`} onClick={()=>isOpenSubmenu(2)}><span className="icon"><FaCartArrowDown /></span>Orders<span className="arrow"><FaAngleRight /></span></Button>
                </Link>
                
            </li>
            <li>
                <Link>
                  <Button className={`w-100 ${activeTab===3 && isToggleSubmenu===true ? 'active' :''}`} onClick={()=>isOpenSubmenu(3)}><span className="icon"><MdMessage /></span>Messages<span className="arrow"><FaAngleRight /></span></Button>
                </Link>
                
            </li>
            <li>
                <Link>
                  <Button className={`w-100 ${activeTab===4 && isToggleSubmenu===true ? 'active' :''}`} onClick={()=>isOpenSubmenu(4)}><span className="icon"><IoNotifications /></span>Notifications<span className="arrow"><FaAngleRight /></span></Button>
                </Link>
                
            </li>
            <li>
                <Link>
                  <Button className={`w-100 ${activeTab===5 && isToggleSubmenu===true ? 'active' :''}`} onClick={()=>isOpenSubmenu(5)}><span className="icon"><IoSettings /></span>Settings<span className="arrow"><FaAngleRight /></span></Button>
                </Link>
                
            </li>
        </ul>

        <br />

       <div className="logoutWrapper">
         <div className="logoutBox">
            <Button variant="contained"><RiLogoutCircleRFill />Logout</Button>
         </div>
       </div>
       </div>
      </>
    )
}

export default Sidebar;