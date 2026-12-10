class specialheader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <nav class="navbar navbar-expand-lg bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="../index.html">Marmi</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="../index.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="../Website/Blog.html">Blog</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="../Website/About.html">About</a>
        </li>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="../Website/Projects.html">Projects</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="../Website/Contact.html">Contact</a>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search">
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
    `;
  }
}
customElements.define('special-header', specialheader);
class SpecialFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="bg-light text-center py-4 mt-5 style="--bs-bg-opacity: 0.8;">
        <div class="container">
          <p class="mb-2">&copy; ${new Date().getFullYear()} Marmi's World</p>
          <nav aria-label="Footer navigation">
            <a href="../index.html" class="mx-2">Home</a>
            <a href="../Website/About.html" class="mx-2">About</a>
            <a href="../Website/Blog.html" class="mx-2">Blog</a>
            <a href="../Website/Projects.html" class="mx-2">Projects</a>
            <a href="../Website/Contact.html" class="mx-2">Contact</a>
          </nav>
        </div>
      </footer>
    `;
  }
}

customElements.define("special-footer", SpecialFooter);