type ProfileCardProps = {
  imageUrl: string;   // link da imagem
  name: string;       // nome da pessoa
  title: string;      // cargo ou título
  Github: string;     // link do GitHub
};

export default function ProfileCard({ imageUrl, name, title, Github }: ProfileCardProps) {
  return (
    <div style={{
      maxWidth: "250px",
      padding: "16px",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      textAlign: "center",
      background: "rgba(255,255,255,0.9)",
      backgroundColor: "blur(6px)"
    }}>
      {/* Foto */}
      <img
        src={imageUrl}
        alt={name}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          objectFit: "cover"
        }}
      />

      {/* Nome e título */}
      <h2 style={{ fontSize: "1.2rem", margin: "8px 0", color: "#0f4c81" }}>{name}</h2>
      <p style={{ color: "gray" }}>{title}</p>

      {/* Link do GitHub */}
      <a
        href={Github}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          marginTop: "12px",
          padding: "8px 16px",
          borderRadius: "8px",
          background: "black",
          color: "white",
          textDecoration: "none"
        }}
      >
        GitHub
      </a>
    </div>
  );
}
