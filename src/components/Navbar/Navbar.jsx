import React, { useState } from "react";

const Navbar = () => {
    const [active, setActive] = useState("");

    const toggleImage = (e) => {
        e.preventDefault();

        if (active === "img") {
            setActive("");
        } else {
            setActive("img");
        }
    };

    return (
        <>
            <section>
                <nav className="navbar navbar-expand-lg bg-white shadow-sm fixed-top ">
                    <a className="navbar-brand" href="#">
                        <img
                            src="https://dummyimage.com/400x100/ffffff/000000&text=THE+FEINHEI"
                            alt="logo"
                            width="200"
                        />
                    </a>

                    <ul className="navbar-nav gap-3 ms-auto">

                        <li className="nav-item ">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                Designer Brands
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                All Collections
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                Women
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                Men
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                Gift Card
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#" onClick={toggleImage}>
                                Wishlist
                            </a>
                        </li>

                    </ul>
                </nav>
            </section>

            {active == "img" && (
                <div className="overlay" onClick={() => setActive("")}>
                    <img src="/0987.avif" className="overlay-img" />
                </div>
            )}
        </>
    );
};

export default Navbar;