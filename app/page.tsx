import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <Image src="/spotag2.png" alt="Spotag" width={200} height={200} />
      <h1 style={{
        fontSize: '3rem',
        fontWeight: 'bold',
        margin: '20px 0',
        color: 'var(--foreground)'
      }}>Spotag</h1>
      <p style={{
        fontSize: '0.875rem',
        color: '#6b7280',
        maxWidth: '400px',
        marginBottom: '10px',
      }}>Scannez un tag NFC avec votre téléphone, ouvrez-le avec votre PC</p>
      <Link href='/readme'
        style={{
          fontSize: '0.875rem',
          cursor: 'pointer',
          marginBottom: '30px',
          color:'#16a34a'
        }}
        className="readme-txt"
      >Voir le README</Link>
      <Link
        href="/SpotagSetup.exe"
        download
        className="download-button"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" style={{ marginRight: '6px' }}>
          <path fill="currentColor" d="M12 16.5a1 1 0 0 1-1-1V5.91l-3.29 3.3a1 1 0 1 1-1.42-1.42l5-5a1 1 0 0 1 1.42 0l5 5a1 1 0 1 1-1.42 1.42L13 5.91V15.5a1 1 0 0 1-1 1Z" />
          <path fill="currentColor" d="M19 20.5H5a1 1 0 1 1 0-2h14a1 1 0 1 1 0 2Z" />
        </svg>
        Télécharger l'application (Windows)
      </Link>
    </div>
  );
}
