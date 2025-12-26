import { useEffect, useContext , useState} from 'react';
import Logo from '../../assets/images/logo.png';
import { MyContext } from '../../App';
import pattern from '../../assets/images/pattern.webp';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import googleIcon from '../../assets/images/googlelogo.png';


const Login=()=>{
    
    const [inputIndex, setInputIndex] = useState(0);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const context = useContext(MyContext);

    useEffect(() => {
        context.setIsHideSidebarAndHeader(true);
    }, []); 
    
    const focusInput = (index) => {
        setInputIndex(index);
    }    


    return(
        <>
           <img src={pattern} className='pattern' alt='pattern' />
           <section className="loginSection">
            <div className="loginBox">
                <div className='logo text-center'><img src={Logo} width='150px' alt='logo'/></div>
                <h5 className='font-weight-bold'>Login To Dashify</h5>
                <div className='wrapper mt-3 card border'>
                   <form>
                      <div className={ `form-group position-relative ${inputIndex ===0 && 'focus'}`}>
                        <span className='icon'><MdEmail /></span>
                        <input type='text' className='form-control' placeholder='Email Address' onFocus={()=>focusInput(0)} onBlur={()=>setInputIndex(null)} autoFocus/>
                      </div>
                      <div className={ `form-group position-relative ${inputIndex ===1 && 'focus'}`}>
                        <span className='icon'><RiLockPasswordFill /></span>
                        <input type={`${isShowPassword===true ? 'text' : 'password'}`} className='form-control' placeholder='Password' onFocus={()=>focusInput(1)} onBlur={()=>setInputIndex(null)}/>
                        <span className='toggleShowPassword' onClick={()=> setIsShowPassword(!isShowPassword)}>
                            {
                                isShowPassword===true ? <IoEyeOff /> : <IoEye />
                            }
                            
                        </span>
                      </div>

                      <div className='form-group'>
                        <Button className='btn-pink btn-big w-100'>Sign In</Button>
                      </div>

                      <div className='form-group text-center mb-0'>
                        <Link to={'/forgot-password'} className='link'>Forgot Password</Link>
                        <div className='d-flex align-items-center justify-content-center or mt-3 mb-3'>
                          <span className='line'></span>
                          <span className='txt'>or</span>
                          <span className='line'></span>
                        </div>
                        <Button variant='outlined' color='error' className='w-100 btn-lg btn-big loginwithGoogle'><img src={googleIcon} width="45px" />&nbsp; Sign In with Google</Button>
                      </div>
                   </form>
                </div>

                <div className='wrapper mt-3 card border footer p-3'>
                    <span className='text-center'>Don't have an account?<Link to={'/signUp'} className='link color ml-2'>Register</Link> </span>
                </div>


            </div>
           </section>
        </>
    )
}

export default Login;