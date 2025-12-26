import { useEffect, useContext , useState} from 'react';
import Logo from '../../assets/images/logo.png';
import { MyContext } from '../../App';
import pattern from '../../assets/images/pattern.webp';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { IoShieldCheckmark } from "react-icons/io5";
import { IoMdHome } from "react-icons/io";
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { Link } from 'react-router-dom';

import googleIcon from '../../assets/images/googlelogo.png';

const SignUp=()=>{
    const [inputIndex, setInputIndex] = useState(0);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
    const context = useContext(MyContext);

    useEffect(() => {
        context.setIsHideSidebarAndHeader(true);
        window.scrollTo(0, 0);
    }, []); 
    
    const focusInput = (index) => {
        setInputIndex(index);
    }    


    return(
        <>
           <img src={pattern} className='pattern' alt='pattern' />
           <section className="loginSection signupSection">
                <div className='row'>
                    <div className='col-md-8 d-flex align-items-center flex-column part1 justify-content-center'>
                        <h1>BEST UI/UX FASHION <span style={{color:'#fc0c65'}}>ECOMMERCE DASHBOARD</span> AND ADMIN PANEL</h1>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        <div className='w-100 mt-4 res-btn'>
                            <Link to={'/'}><Button className='btn-pink btn-lg btn-big'><IoMdHome /> &nbsp;Go To Home</Button></Link>
                        </div>
                    </div>
                    <div className='col-md-4 pr-0'>
                        <div className="loginBox">
                        <div className='logo text-center'><img src={Logo} width='150px' alt='logo'/></div>
                        <h5 className='font-weight-bold head'>Register a New account</h5>
                        <div className='wrapper mt-3 card border'>
                            <form>
                            <div className={ `form-group position-relative ${inputIndex ===0 && 'focus'}`}>
                                <span className='icon'><FaUserCircle /></span>
                                <input type='text' className='form-control' placeholder='Enter Your Name' onFocus={()=>focusInput(0)} onBlur={()=>setInputIndex(null)} autoFocus/>
                                </div>
                                <div className={ `form-group position-relative ${inputIndex ===1 && 'focus'}`}>
                                <span className='icon'><MdEmail /></span>
                                <input type='text' className='form-control' placeholder='Email Address' onFocus={()=>focusInput(1)} onBlur={()=>setInputIndex(null)}/>
                                </div>
                                <div className={ `form-group position-relative ${inputIndex ===2 && 'focus'}`}>
                                    <span className='icon'><RiLockPasswordFill /></span>
                                    <input type={`${isShowPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Enter Your Password' onFocus={()=>focusInput(2)} onBlur={()=>setInputIndex(null)}/>
                                    <span className='toggleShowPassword' onClick={()=> setIsShowPassword(!isShowPassword)}>
                                    {
                                        isShowPassword===true ? <IoEyeOff /> : <IoEye />
                                    }
                                    </span>
                                </div>
                                <div className={ `form-group position-relative ${inputIndex ===3 && 'focus'}`}>
                                    <span className='icon'><IoShieldCheckmark /></span>
                                    <input type={`${isShowConfirmPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Confirm Your Password' onFocus={()=>focusInput(3)} onBlur={()=>setInputIndex(null)}/>
                                    <span className='toggleShowPassword' onClick={()=> setIsShowConfirmPassword(!isShowConfirmPassword)}>
                                    {
                                        isShowConfirmPassword===true ? <IoEyeOff /> : <IoEye />
                                    }
                                    </span>
                                </div>

                                <FormControlLabel  control={<Checkbox />} label="I agree to all the Terms and Conditions"/>

                                <div className='form-group'>
                                    <Button className='btn-pink btn-big w-100'>Sign Up</Button>
                                </div>

                                <div className='form-group text-center mb-0'>
                                    <div className='d-flex align-items-center justify-content-center or mt-3 mb-3'>
                                        <span className='line'></span>
                                        <span className='txt'>or</span>
                                        <span className='line'></span>
                                    </div>
                                    <Button variant='outlined' color='error' className='w-100 btn-lg btn-big loginwithGoogle'><img src={googleIcon} width="45px" />&nbsp; Sign In with Google</Button>
                                </div>

                                <div className='wrapper mt-3 card border footer p-3'>
                                  <span className='text-center'>Already have an account?<Link to={'/login'} className='link color ml-2'>Login</Link> </span>
                                </div>
                                </form>
                            </div>

                            
                        </div>
                    </div>
                </div>
           </section>
        </>
    )
}

export default SignUp;