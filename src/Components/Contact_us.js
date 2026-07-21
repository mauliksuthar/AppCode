import React from 'react';
const ContactUs = () => {
    return (
        <>
            {/* breadcrumb-area start */}
            <div className="breadcrumb-area">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="breadcrumb_box text-center">
                                <h2 className="breadcrumb-title">Contact us</h2>
                                {/* breadcrumb-list start */}
                                <ul className="breadcrumb-list">
                                    <li className="breadcrumb-item"><a href="/">Home</a></li>
                                    <li className="breadcrumb-item active">Contact us </li>
                                </ul>
                                {/* breadcrumb-list end */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* breadcrumb-area end */}


            <div id="main-wrapper">
                <div className="site-wrapper-reveal">
                    {/*====================  Conact us Section Start ====================*/}
                    <div className="contact-us-section-wrappaer section-space--pt_100 section-space--pb_70">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6 col-lg-6">
                                    <div className="conact-us-wrap-one mb-30">
                                        <h3 className="heading">To make requests for <br />further information, <br /><span className="text-color-primary">contact us</span> via our social channels. </h3>
                                        <div className="sub-heading">We just need a couple of hours!</div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-lg-6">
                                    <div className="contact-form-wrap">
                                        {/* <form id="contact-form" action="http://whizthemes.com/mail-php/jowel/mitech/php/mail.php" method="post"> */}
                                        <form id="contact-form" action="assets/php/mail.php" method="post">
                                            <div className="contact-form">
                                                <div className="contact-input">
                                                    <div className="contact-inner">
                                                        <input name="con_name" type="text" placeholder="Name *" required />
                                                    </div>
                                                    <div className="contact-inner">
                                                        <input name="con_email" type="email" placeholder="Email *" required />
                                                    </div>
                                                </div>
                                                <div className="contact-inner">
                                                    <input name="con_subject" type="text" placeholder="Subject *" required />
                                                </div>
                                                <div className="contact-inner contact-message">
                                                    <textarea name="con_message" placeholder="Please describe what you need." required defaultValue={""} />
                                                </div>
                                                <div className="submit-btn mt-20">
                                                    <button className="ht-btn ht-btn-md" type="submit">Send message</button>
                                                    <p className="form-messege" />
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*====================  Conact us Section End  ====================*/}
                    {/*====================  Conact us info Start ====================*/}
                    <div className="contact-us-info-wrappaer section-space--pb_100">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-4 col-md-6">
                                    <div className="conact-info-wrap mt-30">
                                        <h5 className="heading mb-20">Ahmedabad</h5>
                                        <ul className="conact-info__list">
                                            <li>28,2nd Floor R3 The Mall,</li>
                                            <li>Opp. Manav Mandir, Gurukul Road, Memnagar,</li>
                                            <li>Ahmedabad, Gujarat, India.</li>
                                            <li><a  className="hover-style-link text-color-primary">info@appcoreinnovations.com</a></li>
                                            <li><a href="#" className="hover-style-link text-black font-weight--bold">(+91) 999 885 524 9</a></li>
                                        </ul>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    {/*====================  Conact us info End  ====================*/}
                    {/*========== Call to Action Area Start ============*/}
                    <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_two">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-xl-8 col-lg-7">
                                    <div className="cta-content md-text-center">
                                        <h3 className="heading">We run all kinds of IT services that vow your <span className="text-color-primary"> success</span></h3>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-5">
                                    <div className="cta-button-group--two text-center">
                                        {/* <a href="#" className="btn btn--white btn-one"><span className="btn-icon me-2"><i className="far fa-comment-alt" /></span> Let's talk</a> */}
                                        <a href="#" className="btn btn--secondary btn-two "><span className="btn-icon me-2"><i className="fas fa-info-circle" /></span> Get info</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*========== Call to Action Area End ============*/}
                </div>

            </div>












        </>

    );
};

export default ContactUs;