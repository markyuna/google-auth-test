"use client";

import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

function HomeContent() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Cargando...</p>;
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 500,
          border: "1px solid #ddd",
          borderRadius: 16,
          padding: 24,
        }}
      >
        <h1 style={{ marginBottom: 20 }}>Google Auth Test</h1>

        {session?.user ? (
          <div>
            <p><strong>Conectado como:</strong></p>
            <p>{session.user.name}</p>
            <p>{session.user.email}</p>

            {session.user.image ? (
              <img
                src={session.user.image}
                alt="avatar"
                width={80}
                height={80}
                style={{ borderRadius: "999px", marginTop: 12 }}
              />
            ) : null}

            <button
              onClick={() => signOut()}
              style={{
                marginTop: 20,
                padding: "10px 16px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
              }}
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <button
            onClick={() => signIn("google")}
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
            }}
          >
            Continuar con Google
          </button>
        )}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <SessionProvider>
      <HomeContent />
    </SessionProvider>
  );
}