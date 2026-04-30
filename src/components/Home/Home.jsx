
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div>

      <section
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          color: "white",
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          style={{ maxWidth: "500px" }}
        >
          <h1 style={{ fontSize: "90px",
             margin: 0, 
             color: "#aaa" }}>
            Designed
          </h1>
          <h1 style={{ fontSize: "90px",
             margin: 0,
              color: "#aaa" }}>
            for a life
          </h1>
          <p style={{ fontSize: "40px",
             marginTop: "10px" }}>
            well considered
          </p>
        </motion.div>
      </section>

      {/* SECTION 2 */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#cfdcdd",
          color: "#000",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ textAlign: "center" }}
        >
          <h2 style={{ fontSize: "20px" }}>
            Icon Edit: The Designers We Carry
          </h2>
          <p style={{ fontSize: "18px" }}>
            Sourced through reputable Italian ateliers and verified partners.
          </p>
        </motion.div>

        {/* BOX GRID */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            width: "100%",
          }}
        >

          {/* BOX 1 */}
          <div style={boxStyle}>
            <p style={textStyle}>
              Known for its rock-chic Parisian elegance and high-fashion tailoring - particularly its sharp tuxedo jackets (Le Smoking), sleek boots, and iconic leather goods that define contemporary luxury minimalism
            </p>
          </div>

          {/* BOX 2 */}
          <div style={boxStyle}>
            <p style={textStyle}>
              Known for bold Mediterranean glamour and unmistakable Sicilian influence - particularly ornate prints, baroque embellishments, and sensual tailoring that embody Italian extravagance and global fashion prestige.
            </p>
          </div>

          {/* BOX 3 */}
          <div style={boxStyle}>
            <p style={textStyle}>Known for its soft, feminine luxury prêt-à-porter that ushered in youthful Parisian elegance-particularly its flowing silhouettes and romantic details that helped define the concept of modern luxury ready-to-wear</p>
          </div>

          {/* BOX 4 */}
          <div style={boxStyle}>
            <p style={textStyle}>Known for its minimalistic, ready-to-wear that prioritize timeless elegance over trends - particularly its high-end leather totes, structured outerwear, and cashmere essentials under the Olsen twins' prestigious label</p>
          </div>
          {/* BOX 5 */}
          <div style={boxStyle}>
            <p style={textStyle}> Known for its romantic elegance and couture heritage combined with modern luxury appeal - particularly its Rockstud heels, signature red dresses, and sophisticated ready-to-wear collections</p>
          </div>

          {/* BOX 6 */}
          <div style={boxStyle}>
            <p style={textStyle}>Known for its glamorous, finely crafted footwear combined with red-carpet sparkle particularly its stilettos, embellished sandals, and iconic evening shoes worn worldwide.</p>
          </div>

        </motion.div>
      </section>

      {/* SECTION 3 */}
      <section
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://thefeinheit.com/wp-content/uploads/2026/04/Luxury2587-xh8x3nmxz9cowqw.webp')",
          
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          color: "white",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 style={{ fontSize: "80px" }}>Scroll Experience</h1>
          <p style={{ fontSize: "25px", opacity: 0.8 }}>
            Smooth layered storytelling just like modern portfolio websites.
          </p>
        </motion.div>
      </section>



    </div>
  );
}

/* BOX STYLE */
const boxStyle = {
  background: "#b0b0b0",
  height: "220px",
  width: "100%",
  position: "relative",
  borderRadius: "12px",
  overflow: "hidden",
  boxSizing: "border-box",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/* TEXT STYLE */
const textStyle = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#111",
  textAlign: "center",
};


const overlayStyle = {
  display: "flex",
  height: "100%",
  left: 0,
  position: "absolute",
  top: 0,
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  fontSize: "18px",
};
