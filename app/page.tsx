import Image from "next/image";
 import Link from "next/link";
 

export default function Home() {
  return (
    <main>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/sobre">Sobre</Link>
        <Link href="/contato">Contato</Link>
      </nav>
      <h1>♥Olá Pessoal♥</h1>
      <Image
      src="/gatinhoOla.jpg"
      alt="Gatinho dizendo olá"
      width={500}
      height={300}
      />
      <p>Está é minha 1°pagina feita em Next ♥♥♥</p>

      <div>
        <div className="saudacoes" >
          <Image
          src="/gatinhoHi.jpg"
          alt="Gatinho mostrando a lingua"
          width={100}
          height={30}/>
          <div>
            <p className="msg">I ai galerinha</p>
          </div>
        </div>
      </div>
    </main>
  );
}
