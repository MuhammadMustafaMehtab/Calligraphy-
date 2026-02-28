document.getElementById('nav_bar').innerHTML=`
<nav class="navbar navbar-expand-lg custom-navbar">
  <div class="container-fluid align-items-center">

    <a class="c-navbar2" href="index.html">
      <img src="images/logo-bg edited.png" alt="">
    </a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav mx-auto align-items-center">
        <li class="nav-item">
          <a class="nav-link c-link" href="index.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link mx-2 c-link" href="gallery.html">Gallery</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle c-link" href="#" data-bs-toggle="dropdown">
            Categories
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item c-link" href="arabic.html">Arabic</a></li>
            <li><a class="dropdown-item c-link" href="urdu.html">Urdu</a></li>
            <li><a class="dropdown-item c-link" href="jap.html">Japaneese</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link mx-2 c-link" href="contact.html">Contact Us</a>
        </li>
        <li class="nav-item">
          <a class="nav-link c-link" href="about.html">About Us</a>
        </li>
      </ul>
    </div>

  </div>
</nav>
`