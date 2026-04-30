export default function FooterData() {
  return (
    <div
      className="text-center"
      style={{
        backgroundColor: "#5a6c7f",
        position: "fixed",
        bottom: 0,
        width: "100%",
        color: "white",
        zIndex: 1000,   // IMPORTANT
      }}
    >
      <h1 style={{ marginBottom: "10px" }}>
        Welcome to the Footer
      </h1>

      <p style={{ margin: 0 }}>
        Copyright © 2022 - Office of The Ombudsman Punjab
      </p>
    </div>
  );
}