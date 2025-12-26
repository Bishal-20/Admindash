import React from 'react';
import { useState } from 'react';
import Button from '@mui/material/Button';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import HomeIcon from '@mui/icons-material/Home';
import { emphasize, styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Rating from '@mui/material/Rating';
import { IoCloseSharp, IoCloudUpload } from "react-icons/io5";
import { FaRegImages } from "react-icons/fa";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import OutlinedInput from '@mui/material/OutlinedInput';

const ProductUpload = () => {

    const [categoryVal, setcategoryVal] = useState('');
    const [ratingsVal, setRatingVal] = useState(1);

    const handleChangeCategory = (event) => {
        setcategoryVal(event.target.value);
    };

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
        <>
            <div className='productContent w-100 res-col'>
                <div className='card shadow border-0 w-100 p-4'>
                <h4>Product Upload</h4>
                <nav className='breadcrumbs'>
                    <div role="presentation">
                        <Breadcrumbs aria-label="breadcrumb">
                           <StyledBreadcrumb
                                component="a"
                                href="/"
                                label="Dashboard"
                                icon={<HomeIcon fontSize="small" />}
                            />
                            <StyledBreadcrumb component="a" href="/product" label="Product" />
                            <StyledBreadcrumb component="a" href="/product/upload" label="Product Upload" />
                        </Breadcrumbs>
                    </div>
                </nav>
            </div>
             
            <form className='form'>
                <div className='row'>
                <div className='col-sm-9'>
                    <div className='card p-4'>
                        <h5 className='mb-4'>Basic Information</h5>
                        <div className='form-group mt-3'>
                            <h6>TITLE</h6>
                            <input type="text" className='form-control' placeholder='Enter product title' />
                        </div>
                        <div className='form-group mt-3'>
                            <h6>DESCRIPTION</h6>
                            <textarea className='form-control' rows={4} placeholder='Enter product description'></textarea>
                        </div>

                        <div className='row'>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>CATEGORY</h6>
                                <Select
                                value={categoryVal}
                                onChange={handleChangeCategory}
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
                                </div>  
                            </div>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>BRAND</h6>
                                <Select
                                value={categoryVal}
                                onChange={handleChangeCategory}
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
                              </div>
                            </div>
                        </div>

                        <div className='row'>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>REGULAR PRICE</h6>
                                <input type="text" className='form-control' placeholder='Type here' />
                                </div>
                            </div>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>DISCOUNT PRICE</h6>
                                <input type="text" className='form-control' placeholder='Type Here' />
                                </div>
                            </div>      
                        </div>

                        <div className='row'>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>RATINGS</h6>
                                <Rating
                                    name="simple-controlled"
                                    value={ratingsVal}
                                    onChange={(event, newValue) => {
                                    setRatingVal(newValue);
                                    }}
                                />
                                </div>
                            </div>
                            <div className='col'>
                                <div className='form-group'>
                                <h6>PRODUCT STOCK</h6>
                                <input type="text" className='form-control' placeholder='Type Here' />
                                </div>
                            </div>      
                        </div>
                    </div>

                    <br />
                        <div className='card p-4 mt-0'>
                            <div className='imagesUploadSec'>
                                <h6 className='mb-4'>Media And Published</h6>
                                <div className='imgUploadBox d-flex align-items-center'>
                                    <div className='uploadBox'>
                                        <span className='remove'><IoCloseSharp /></span>
                                        <div className='box'>
                                            <LazyLoadImage alt={"image"} effect="blur" className="w-100" src={'https://mironcoder-hotash-react.netlify.app/images/product/single/02.webp'} />
                                        </div>
                                    </div>

                                    <div className='uploadBox'>
                                        <input type="file"  multiple name="images" />
                                        <div className='info'>
                                            <FaRegImages className='svg'/>
                                            <h5>Image Upload</h5>
                                        </div>
                                    </div>
                                </div> 
                                <br />
                                <Button className="btn-pink btn-lg btn-big w-100"><IoCloudUpload /> &nbsp; Publish and View</Button>

                            </div>
                        </div>
                        
                </div>
                </div> 
            </form>     
            
        </div>
        </>
    )
}

export default ProductUpload;