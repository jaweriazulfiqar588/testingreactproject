import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import React, { useState } from "react";

import bgImg from "./images/Back.jpg";

import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";

import Home from "./components/Home/Home";
import About from "./components/About/About.jsx";
import New from "./components/New/New.jsx";
import Products from "./components/Products/Products.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Career from "./components/Career/Career.jsx";

import Phone from "./Phone.jsx";
import Laptop from "./Laptop.jsx";
import Task from "./components/Task/Task.jsx";
import Create from "./components/Create/Create.jsx";
import MobileCRUD from "./components/MobileCRUD.jsx";
import Movies from "./components/Movies";


function User() {
  const { id } = useParams();

  return (
    <>
      <h2 style={{ textAlign: "center" }}>
        User Profile ID: {id}
      </h2>
      <Create />
    </>
  );
}

const NotFound = () => {

  const [searchTerm, setSearchTerm] = useState("");

  const movies = [
    {
      id: 1,
      title: "Minions",
      poster: "https://static0.moviewebimages.com/wordpress/wp-content/uploads/2022/11/Minions-Rise-of-Gru-Illumination-1.jpg?w=1200&h=628&fit=crop"
    },
    {
      id: 2,
      title: "Avengers",
      poster: "https://i.ebayimg.com/images/g/H6IAAOSwtNdaxxYY/s-l1200.jpg"
    },
    {
      id: 3,
      title: "Batman",
      poster: "https://static0.thegamerimages.com/wordpress/wp-content/uploads/2023/10/untitled-design.png?w=1600&h=900&fit=crop"
    },
    {
      id: 4,
      title: "Inception",
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTugzMVJ4o2QMfSmvNBEIwD0ansHm92KX-G5w&s"
    },
    {
      id: 5,
      title: "Interstellar",
      poster: "https://edgroom-blogs.s3.ap-south-1.amazonaws.com/202310071805064792540_38983_u23h.jpg"
    },
    {
      id: 6,
      title: "Joker",
      poster: "https://c8.alamy.com/comp/2Y1YRG5/release-date-october-4-2024-title-joker-folie-a-deux-studio-dc-entertainment-director-todd-phillips-plot-sequel-to-the-film-joker-from-2019-starring-joaquin-phoenix-as-arthur-fleck-aka-joker-lady-gaga-as-harley-quinn-poster-art-credit-image-dc-entertainmententertainment-pictureszumapresscom-editorial-usage-only!-not-for-commercial-usage!-2Y1YRG5.jpg"
    }
  ];
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h2 className="text-center text-white">Find Movies 🎬</h2>

      <div className="d-flex justify-content-center mt-4">
        <div className="input-group w-50">
          <span className="input-group-text bg-white">
            <i className="bi bi-search"></i>
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Search movies"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="container mt-5">
        <div className="row">
          {filteredMovies.map((movie) => (
            <div className="col-md-4 mb-4" key={movie.id}>
              <div className="card shadow">

                <img
                  src={movie.poster}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                  alt={movie.title}
                />

                <div className="card-body text-center">
                  <h5 className="card-title">{movie.title}</h5>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <>
      <BrowserRouter>

        <Header />
        <Navbar />

       
        <div style={{ minHeight: "100vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/new" element={<New />} />
            <Route path="/task" element={<Task />} />

            <Route path="/products" element={<Products />}>
              <Route
                index
                element={
                  <h3 style={{ textAlign: "center" }}>
                    Please select a product
                  </h3>
                }
              />
              <Route path="phone" element={<Phone />} />
              <Route path="laptop" element={<Laptop />} />
              <Route path="mobiles" element={<MobileCRUD />} />
            </Route>

            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />

            <Route path="/user/:id" element={<User/>} />
            <Route path="/movies" element={<Movies />}/>
            <Route path="*" element={<NotFound />} />

          </Routes> 
        </div>
      </BrowserRouter>
      
    </>
  );
}
export default App;