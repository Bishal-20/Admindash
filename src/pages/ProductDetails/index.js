import React from "react";
import { useRef } from "react";
import Breadcrumbs from '@mui/material/Breadcrumbs';
import HomeIcon from '@mui/icons-material/Home';
import Button from "@mui/material/Button";
import { emphasize, styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import { MdBrandingWatermark } from "react-icons/md";
import { PiDiamondsFourFill } from "react-icons/pi";
import { IoIosColorPalette } from "react-icons/io";
import { IoPricetagsSharp } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { PiStarHalfFill } from "react-icons/pi";
import { PiResizeFill } from "react-icons/pi";
import { IoMdSettings } from "react-icons/io";
import { MdReply } from "react-icons/md";
import { IoMdCheckmarkCircle } from "react-icons/io";
import UserImg from "../../components/userImg";
import Rating from '@mui/material/Rating';

import Slider from "react-slick";

const ProductDetails = () => {

    const productSliderBig = useRef(null);
    const productSliderSml = useRef(null);

    var productsSlider = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
    };

    var productssmlSlider = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false
    };

    const goToSlide=(index)=>{
        productSliderBig.current.slickGoTo(index);
        productSliderSml.current.slickGoTo(index);
    }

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
            <div className="productContent w-100">
                <div className='card shadow border-0 w-100 p-4 res-col'>
                    <h4>Product View</h4>
                    <nav className='breadcrumbs'>
                        <div role="presentation">
                            <Breadcrumbs aria-label="breadcrumb">
                                <StyledBreadcrumb
                                    component="a"
                                    href="/"
                                    label="Dashboard"
                                    className="breadcrumbs"
                                    icon={<HomeIcon fontSize="small" />}
                                />
                                <StyledBreadcrumb component="a" href="/product" label="Product" className="breadcrumbs"/>
                                <StyledBreadcrumb component="a" href="/product/details" label="Product View" className="breadcrumbs"/>
                            </Breadcrumbs>
                        </div>
                    </nav>
                </div>
                <div className='card productDetailsSection'>
                    <div className='row'>
                        <div className='col-md-5'>
                            <div className="slideWrapper pt-3 pb-3 pl-4 pr-4">
                                <h6 className="mb-3">Product Gallery</h6>
                                <Slider {...productsSlider} ref={productSliderBig} className="sliderBig mb-3">
                                <div className="item">
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/01.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item">
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/02.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item">
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/03.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item">
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/04.webp" alt="product" className="w-100"/>
                                </div>

                            </Slider>
                            <Slider {...productssmlSlider} ref={productSliderSml} className="sliderSml">
                                <div className="item " onClick={() => goToSlide(0)}>
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/01.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item" onClick={() => goToSlide(1)}>
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/02.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item" onClick={() => goToSlide(2)}>
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/03.webp" alt="product" className="w-100"/>
                                </div>
                                <div className="item" onClick={() => goToSlide(3)}>
                                    <img src="https://mironcoder-hotash-react.netlify.app/images/product/single/04.webp" alt="product" className="w-100"/>
                                </div>
                            </Slider>
                            </div>
                        </div>
                        <div className='col-md-7'>
                            <div className="slideWrapper pt-3 pb-3 pl-4 pr-4">
                               <h6 className="mb-3">Product Details</h6>

                               <h4>Formal suits for men wedding slim fit 3 piece dress business party jacket</h4>
                               <div className="productInfo mt-3">
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><MdBrandingWatermark /></span>
                                        <span className="name">Brand</span>
                                    </div>
                                    <div className="col-sm-9">
                                        :  <span>Ecstasy</span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><PiDiamondsFourFill /></span>
                                        <span className="name">Category</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span> Men's</span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><IoMdSettings /></span>
                                        <span className="name">Tags</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span>
                                            <ul className="list list-inline tags sml">
                                                <li className="list list-inline-item">
                                                    <span>SUITE</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>PARTY</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>DRESS</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>SMART</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>MAN</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>STYLES</span>
                                                </li>
                                            </ul>
                                        </span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><IoIosColorPalette /></span>
                                        <span className="name">Color</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span>
                                            <ul className="list list-inline tags sml">
                                                <li className="list list-inline-item">
                                                    <span>RED</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>BLUE</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>GREEN</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>YELLOW</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>PURPLE</span>
                                                </li>
                                            </ul>
                                        </span> 
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><PiResizeFill /></span>
                                        <span className="name">Size</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span>
                                            <ul className="list list-inline tags sml">
                                                <li className="list list-inline-item">
                                                    <span>SM</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>MD</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>LG</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>XL</span>
                                                </li>
                                                <li className="list list-inline-item">
                                                    <span>XXL</span>
                                                </li>
                                            </ul>
                                        </span> 
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><IoPricetagsSharp /></span>
                                        <span className="name">Price</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span className="newPrice">$15.00</span>
                                        <span className="oldPrice text-danger">$21.00</span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><FaShoppingCart /></span>
                                        <span className="name">Stock</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span> (68) piece </span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><PiStarHalfFill /></span>
                                        <span className="name">Review</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span> (03) review </span>
                                    </div>
                                  </div>
                                  <div className="row mb-2">
                                    <div className="col-sm-3 d-flex align-items-center">
                                        <span className="icon"><IoMdCheckmarkCircle /></span>
                                        <span className="name">Published</span>
                                    </div>
                                    <div className="col-sm-9">
                                        : <span> 02 feb 2020 </span>
                                    </div>
                                  </div>
                               </div>
                            </div>
                            
                        </div>
                    </div>

                    <div className="p-4">
                        <h6 className="mt-4 mb-3">Product description</h6>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae reprehenderit repellendus expedita esse cupiditate quos doloremque rerum, corrupti ab illum est nihil, voluptate ex dignissimos! Sit voluptatem delectus nam, molestiae, repellendus ab sint quo aliquam debitis amet natus doloremque laudantium? Repudiandae, consequuntur, officiis quidem quo deleniti, autem non laudantium sequi error molestiae ducimus accusamus facere velit consectetur vero dolore natus nihil temporibus aspernatur quia consequatur? Consequuntur voluptate deserunt repellat tenetur debitis molestiae doloribus dicta. In rem illum dolorem atque ratione voluptates asperiores maxime doloremque laudantium magni neque ad quae quos quidem, quaerat rerum ducimus blanditiis reiciendis</p>
                         
                        <br />
                        <h6 className="mt-4 mb-4">Rating Analytics</h6>

                        <div className="ratingSection">
                            <div className="ratingrow d-flex align-items-center">
                                <span className="col1">5 star</span>
                                <div className="col2">
                                    <div className="progress">
                                       <div className="progress-bar" style={{width:'90%'}}></div>
                                    </div>   
                                </div>
                                <span className="col3">(22)</span>
                            </div>
                            <div className="ratingrow d-flex align-items-center">
                                <span className="col1">4 star</span>
                                <div className="col2">
                                    <div className="progress">
                                       <div className="progress-bar" style={{width:'60%'}}></div>
                                    </div>   
                                </div>
                                <span className="col3">(06)</span>
                            </div>
                            <div className="ratingrow d-flex align-items-center">
                                <span className="col1">3 star</span>
                                <div className="col2">
                                    <div className="progress">
                                       <div className="progress-bar" style={{width:'40%'}}></div>
                                    </div>   
                                </div>
                                <span className="col3">(05)</span>
                            </div>
                            <div className="ratingrow d-flex align-items-center">
                                <span className="col1">2 star</span>
                                <div className="col2">
                                    <div className="progress">
                                       <div className="progress-bar" style={{width:'30%'}}></div>
                                    </div>   
                                </div>
                                <span className="col3">(03)</span>
                            </div>
                            <div className="ratingrow d-flex align-items-center">
                                <span className="col1">1 star</span>
                                <div className="col2">
                                    <div className="progress">
                                       <div className="progress-bar" style={{width:'10%'}}></div>
                                    </div>   
                                </div>
                                <span className="col3">(02)</span>
                            </div>
                        </div>
                        
                        <br />
                        <h6 className="mt-4 mb-4">Customer_reviews</h6>

                        <div className="reviewSection">
                            <div className="reviewsRow">
                                <div className="row">
                                    <div className="col-sm-7 d-flex">
                                        <div className="d-flex flex-column">
                                            <div className="userInfo d-flex align-items-center mb-3">
                                               <UserImg img="https://mironcoder-hotash-react.netlify.app/images/avatar/01.webp" lg={true}/>
                                                <div className="info pl-3">
                                                  <h6>Miron Mahmud</h6>
                                                  <span>2 months ago</span>
                                                </div>
                                            </div>
                                            <Rating name="read-only" value={4.5} readOnly precision={0.5}/>
                                        </div>
                                        
                                    </div>

                                    <div className="col-sm-5 d-flex align-items-center">
                                        <div className="ml-auto">
                                            <Button className="btn-pink btn-lg  btn-big ml-auto"><MdReply />&nbsp;Reply</Button>
                                        </div>
                                    </div>
                                    <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>

                                </div>
                            </div>

                            <div className="reviewsRow reply">
                                <div className="row">
                                    <div className="col-sm-7 d-flex">
                                        <div className="d-flex flex-column">
                                            <div className="userInfo d-flex align-items-center mb-3">
                                               <UserImg img="https://mironcoder-hotash-react.netlify.app/images/avatar/02.webp" lg={true}/>
                                                <div className="info pl-3">
                                                  <h6>Miron Mahmud</h6>
                                                  <span>2 months ago</span>
                                                </div>
                                            </div>
                                            <Rating name="read-only" value={4.5} readOnly precision={0.5}/>
                                        </div>
                                        
                                    </div>

                                    <div className="col-sm-5 d-flex align-items-center">
                                        <div className="ml-auto">
                                            <Button className="btn-pink btn-lg  btn-big ml-auto"><MdReply />&nbsp;Reply</Button>
                                        </div>
                                    </div>
                                    <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>

                                </div>
                            </div>

                             <div className="reviewsRow reply">
                                <div className="row">
                                    <div className="col-sm-7 d-flex">
                                        <div className="d-flex flex-column">
                                            <div className="userInfo d-flex align-items-center mb-3">
                                               <UserImg img="https://mironcoder-hotash-react.netlify.app/images/avatar/02.webp" lg={true}/>
                                                <div className="info pl-3">
                                                  <h6>Miron Mahmud</h6>
                                                  <span>2 months ago</span>
                                                </div>
                                            </div>
                                            <Rating name="read-only" value={4.5} readOnly precision={0.5}/>
                                        </div>
                                        
                                    </div>

                                    <div className="col-sm-5 d-flex align-items-center">
                                        <div className="ml-auto">
                                            <Button className="btn-pink btn-lg  btn-big ml-auto"><MdReply />&nbsp;Reply</Button>
                                        </div>
                                    </div>
                                    <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>

                                </div>
                            </div>

                            <div className="reviewsRow">
                                <div className="row">
                                    <div className="col-sm-7 d-flex">
                                        <div className="d-flex flex-column">
                                            <div className="userInfo d-flex align-items-center mb-3">
                                               <UserImg img="https://mironcoder-hotash-react.netlify.app/images/avatar/01.webp" lg={true}/>
                                                <div className="info pl-3">
                                                  <h6>Miron Mahmud</h6>
                                                  <span>2 months ago</span>
                                                </div>
                                            </div>
                                            <Rating name="read-only" value={4.5} readOnly precision={0.5}/>
                                        </div>
                                        
                                    </div>

                                    <div className="col-sm-5 d-flex align-items-center">
                                        <div className="ml-auto">
                                            <Button className="btn-pink btn-lg  btn-big ml-auto"><MdReply />&nbsp;Reply</Button>
                                        </div>
                                    </div>
                                    <p className="mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, adipisci natus quod magni omnis quas.</p>

                                </div>
                            </div>
                        </div>

                        <br />

                        <h6 className="mb-3 mt-3">Review Reply Form</h6>

                        <form className="reviewForm">
                            <textarea placeholder="Write here"></textarea>
                            <Button className="btn-pink btn-lg btn-big w-100 mt-3">Drop Your Replies</Button>
                        </form>
                    </div>
                </div>
            </div>


        
        </>
    )
}

export default ProductDetails;