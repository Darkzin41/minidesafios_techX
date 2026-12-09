// Identifica o portfólio acadêmico e aponta para o perfil público.
export default function Footer() {
  return (
    <footer className="border-t border-stone-300 dark:border-stone-700">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-5 text-sm text-stone-700 dark:text-stone-300 sm:px-8">
        <p>Portfólio acadêmico · TechX</p>
        <a className="underline underline-offset-4" href="https://github.com/Darkzin41">GitHub</a>
      </div>
    </footer>
  )
}
