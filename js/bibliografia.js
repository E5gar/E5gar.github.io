(function () {
  'use strict';

  const BASE = 'assets/images/Libros/';
  const EXT = 'png';

  const libros = [
    {
      semana: 1,
      n: 1,
      titulo: 'Manual de HTML',
      autor: 'Universidad Nacional Autónoma de México',
      url: 'https://infolibros.org/pdfview/manual-de-html-universidade-nacional-autonoma-do-mexico-613/',
    },
    {
      semana: 1,
      n: 2,
      titulo: 'Programación Web del Frontend al Backend',
      autor: 'Celi Párraga, Boné Andrade y Mora Olivero',
      url: 'https://infolibros.org/pdfview/programacion-web-del-frontend-al-backend-celi-parraga-ricardo-javier-bone-andrade-miguel-fabricio-mora-olivero-aldo-patricio-613/',
    },
    {
      semana: 1,
      n: 3,
      titulo: 'Curso de desarrollo web en entorno de servidor',
      autor: 'Pedro R. Benito da Rocha',
      url: 'https://infolibros.org/pdfview/curso-de-desarrollo-web-en-entorno-de-servidor-pedro-r-benito-da-rocha-613/',
    },
    {
      semana: 1,
      n: 4,
      titulo: 'Pro Git',
      autor: 'Scott Chacon y Ben Straub',
      url: 'https://git-scm.com/book/es/v2',
    },
    {
      semana: 1,
      n: 5,
      titulo: 'Manual Básico de Creación de Páginas Web',
      autor: 'Aragón Emprendedor',
      url: 'https://infolibros.org/pdfview/manual-basico-de-creacion-de-paginas-web-aragon-emprendedor-613/',
    },
    {
      semana: 2,
      n: 1,
      titulo: 'Dive Into HTML5',
      autor: 'Mark Pilgrim',
      url: 'https://mislav.github.io/diveintohtml5/',
    },
    {
      semana: 2,
      n: 2,
      titulo: 'Resilient Web Design',
      autor: 'Jeremy Keith',
      url: 'https://resilientwebdesign.com',
    },
    {
      semana: 2,
      n: 3,
      titulo: 'El gran libro de HTML5, CSS3 y JavaScript',
      autor: 'J.D Gauchat',
      url: 'https://bibliotecadigital.utn.edu.ec/files/original/df49ad39c8a4b8ab877f3f13c7083492a1d4e8c3.pdf',
    },
    {
      semana: 3,
      n: 1,
      titulo: 'CSS Notes for Professionals',
      autor: 'Stack Overflow Contributors & GoalKicker',
      url: 'https://goalkicker.com/CSSBook/',
    },
    {
      semana: 3,
      n: 2,
      titulo: 'Web Style Guide: Foundations of User Experience Design',
      autor: 'Patrick J. Lynch y Sarah Horton',
      url: 'https://webstyleguide.com/',
    },
    {
      semana: 3,
      n: 3,
      titulo: 'Inclusive Components',
      autor: 'Heydon Pickering',
      url: 'https://inclusive-components.design/#components',
    },
    {
      semana: 3,
      n: 4,
      titulo: 'Enduring CSS',
      autor: 'Ben Frain',
      url: 'https://ecss.benfrain.com/',
    },
    {
      semana: 3,
      n: 5,
      titulo: 'Learn to Code HTML & CSS',
      autor: 'Shay Howe',
      url: 'https://learn.shayhowe.com/',
    },
    {
      semana: 4,
      n: 1,
      titulo: 'Eloquent JavaScript',
      autor: 'Marijn Haverbeke',
      url: 'https://eloquentjavascript.net/',
    },
    {
      semana: 4,
      n: 2,
      titulo: 'The JavaScript Standard',
      autor: 'Nicolás Bevacqua',
      url: 'https://ponyfoo.com/articles/standard',
    },
    {
      semana: 4,
      n: 3,
      titulo: 'Structure and Interpretation of Computer Programs, JavaScript Edition',
      autor: 'Harold Abelson y Gerald Jay Sussman',
      url: 'https://sicp.sourceacademy.org/sicpjs.pdf',
    },
    {
      semana: 4,
      n: 4,
      titulo: 'JavaScript Notes for Professionals',
      autor: 'GoalKicker.com',
      url: 'https://goalkicker.com/JavaScriptBook/',
    },
    {
      semana: 4,
      n: 5,
      titulo: 'TypeScript Notes for Professionals',
      autor: 'GoalKicker.com',
      url: 'https://goalkicker.com/TypeScriptBook2',
    },
    {
      semana: 5,
      n: 1,
      titulo: 'React JS Notes for Professionals',
      autor: 'GoalKicker.com',
      url: 'https://goalkicker.com/ReactJSBook/',
    },
    {
      semana: 5,
      n: 2,
      titulo: 'SurviveJS - React: De aprendiz a maestro',
      autor: 'Juho Vepsäläinen y Raúl Expósito',
      url: 'https://librosgratis.dev/books/react-aprendiz-maestro.pdf',
    },
    {
      semana: 5,
      n: 3,
      titulo: 'React in Patterns',
      autor: 'Krasimir Tsonev',
      url: 'https://github.com/krasimir/react-in-patterns/blob/master/book.pdf',
    },
    {
      semana: 5,
      n: 4,
      titulo: 'SurviveJS - Webpack 5',
      autor: 'Juho Vepsäläinen',
      url: 'https://webpack.js.org',
    },
    {
      semana: 5,
      n: 5,
      titulo: 'Node.js Notes for Professionals',
      autor: 'GoalKicker.com',
      url: 'https://goalkicker.com/NodeJSBook/',
    },
    {
      semana: 6,
      n: 1,
      titulo: 'Building User Interfaces for Modern Web Applications: React Programming',
      autor: 'Cheer-Sun Yang (2024)',
      url: 'https://paadopt.org/bookshelf/building-user-interfaces-for-modern-web-applications-react-programming/',
    },
    {
      semana: 6,
      n: 2,
      titulo: 'React: From Basics to Next.js, TypeScript, Fullstack',
      autor: 'School of Web (2026)',
      url: 'https://schoolofweb.net/en/books/modern-react/',
    },
    {
      semana: 6,
      n: 3,
      titulo: 'React Handbook',
      autor: 'Flavio Copes',
      url: 'https://flaviocopes.com/ebooks/react-handbook/',
    },
    {
      semana: 6,
      n: 4,
      titulo: 'React Enlightenment',
      autor: 'Cody Lindley',
      url: 'https://www.reactenlightenment.com/index.html',
    },
    {
      semana: 6,
      n: 5,
      titulo: 'React Book',
      autor: 'Chris Noring',
      url: 'https://softchris.github.io/books/react/',
    },
    {
      semana: 7,
      n: 1,
      titulo: 'React Hooks Manual Desde Cero',
      autor: 'Juan Correa (Developero)',
      url: 'https://developero.io/ebooks/react-hooks-manual-desde-cero',
    },
    {
      semana: 7,
      n: 2,
      titulo: 'React Succinctly',
      autor: 'Samer Buna (Syncfusion)',
      url: 'https://static.boldsign.com/assets/free-ebooks/react-succinctly.pdf',
    },
    {
      semana: 7,
      n: 3,
      titulo: 'Learning Patterns',
      autor: 'Lydia Hallie y Addy Osmani',
      url: 'https://www.patterns.dev/',
    },
    {
      semana: 7,
      n: 4,
      titulo: 'A Guide to React Hooks',
      autor: 'Sébastien Castiel',
      url: 'https://scastiel.gumroad.com/l/use-hooks',
    },
    {
      semana: 7,
      n: 5,
      titulo: 'React Hooks Illustrated: Understand React through hooks',
      autor: 'CodeSketched',
      url: 'https://codesketched.gumroad.com/l/hooks',
    },
    {
      semana: 9,
      n: 1,
      titulo: 'PHP Notes for Professionals',
      autor: 'GoalKicker.com',
      url: 'https://books.goalkicker.com/PHPBook/',
    },
    {
      semana: 9,
      n: 2,
      titulo: 'PHP Programming',
      autor: 'Wikibooks Contributors',
      url: 'https://upload.wikimedia.org/wikipedia/commons/7/73/PHP_Programming.pdf',
    },
    {
      semana: 9,
      n: 3,
      titulo: 'PHP: The Right Way',
      autor: 'Phil Sturgeon y Josh Lockhart',
      url: 'https://leanpub.com/s/DC42EC2731414428AABC750F64A17E34.pdf',
    },
    {
      semana: 9,
      n: 4,
      titulo: 'Servlets and JavaServer Pages: The J2EE Technology Web Tier',
      autor: 'Jayson Falkner y Kevin W. Jones',
      url: 'https://www.icid.org/Falkner_0321136497.pdf',
    },
    {
      semana: 9,
      n: 5,
      titulo: 'The Java EE 5 Tutorial',
      autor: 'Sun Microsystems',
      url: 'https://docs.oracle.com/javaee/5/tutorial/doc/javaeetutorial5.pdf',
    },
    {
      semana: 10,
      n: 1,
      titulo: 'Textbook of Python',
      autor: 'Chris Paton',
      url: 'https://www.textbookofpython.com/',
    },
    {
      semana: 10,
      n: 2,
      titulo: 'Object-oriented Programming in Python for Mathematicians',
      autor: 'David A. Ham',
      url: 'https://object-oriented-python.github.io/index.html',
    },
    {
      semana: 10,
      n: 3,
      titulo: 'Introduction to Python Programming',
      autor: 'Udayan Das, Aubrey Lawson, Chris Mayfield y Narges Norouzi',
      url: 'https://openstax.org/books/introduction-python-programming/pages/1-introduction',
    },
    {
      semana: 10,
      n: 4,
      titulo: 'An Introduction to Programming and Computer Science with Python (Second Edition)',
      autor: 'Clayton Cafiero',
      url: 'https://www.uvm.edu/~cbcafier/assets/itpacs/itpacs_2ed_cafiero.pdf',
    },
    {
      semana: 10,
      n: 5,
      titulo: 'Python para todos: Explorando la información con Python 3',
      autor: 'Charles R. Severance',
      url: 'https://do1.dr-chuck.com/pythonlearn/ES_es/pythonlearn.pdf',
    },
    {
      semana: 11,
      n: 1,
      titulo: 'Django ORM Cookbook',
      autor: 'Agiliq',
      url: 'https://books.agiliq.com/_/downloads/django-orm-cookbook/en/latest/pdf/',
    },
    {
      semana: 11,
      n: 2,
      titulo: 'The Definitive Guide to Django: Web Development Done Right',
      autor: 'Adrian Holovaty y Jacob Kaplan-Moss',
      url: 'http://slav0nic.org.ua/static/books/python/The%20Definitive%20Guide%20to%20Django%20-%20Apress.pdf',
    },
    {
      semana: 11,
      n: 3,
      titulo: 'Django Tutorial',
      autor: 'Tutorialspoint',
      url: 'https://www.tutorialspoint.com/django/django_tutorial.pdf',
    },
    {
      semana: 11,
      n: 4,
      titulo: 'How to Tango with Django',
      autor: 'Leif Azzopardi y David Maxwell',
      url: 'https://tango-with-django.readthedocs.io/_/downloads/en/latest/pdf/',
    },
    {
      semana: 11,
      n: 5,
      titulo: 'Django Documentation',
      autor: 'Django Software Foundation',
      url: 'https://app.readthedocs.org/projects/django/downloads/pdf/6.1.x/',
    },
    {
      semana: 12,
      n: 1,
      titulo: 'Django Admin Cookbook',
      autor: 'Agiliq',
      url: 'https://books.agiliq.com/projects/django-admin-cookbook/',
    },
    {
      semana: 12,
      n: 2,
      titulo: 'Django Projects Cookbook',
      autor: 'Agiliq',
      url: 'https://books.agiliq.com/projects/djenofdjango/',
    },
    {
      semana: 12,
      n: 3,
      titulo: 'Test-Driven Development with Python (3rd Edition)',
      autor: 'Harry J. W. Percival',
      url: 'https://www.obeythetestinggoat.com/pages/book.html',
    },
    {
      semana: 12,
      n: 4,
      titulo: 'Security Engineering: A Guide to Building Dependable Distributed Systems',
      autor: 'Ross Anderson',
      url: 'https://www.cl.cam.ac.uk/~rja14/book.html',
    },
    {
      semana: 12,
      n: 5,
      titulo: 'Software Engineering at Google: Lessons Learned from Programming Over Time',
      autor: 'Titus Winters, Tom Manshreck y Hyrum Wright',
      url: 'https://abseil.io/resources/swe-book',
    },
    {
      semana: 13,
      n: 1,
      titulo: 'RESTful Web Services',
      autor: 'Leonard Richardson y Sam Ruby',
      url: 'https://www.crummy.com/writing/RESTful-Web-Services/',
    },
    {
      semana: 13,
      n: 2,
      titulo: 'Web API Design: The Missing Link',
      autor: 'Apigee, Google Cloud',
      url: 'https://cloud.google.com/files/apigee/apigee-web-api-design-the-missing-link-ebook.pdf?hl=de',
    },
    {
      semana: 13,
      n: 3,
      titulo: 'Undisturbed REST: A Guide to Designing the Perfect API',
      autor: 'Mike Stowe',
      url: 'https://www.onlineprogrammingbooks.com/undisturbed-rest/',
    },
    {
      semana: 13,
      n: 4,
      titulo: 'Practical Guide to Building an API Back End with Spring Boot (Version 2)',
      autor: 'Wim Deblauwe',
      url: 'https://www.infoq.com/minibooks/spring-boot-api-backend-version2',
    },
    {
      semana: 13,
      n: 5,
      titulo: 'ASP.NET Web API Succinctly',
      autor: 'Emanuele DelBono',
      url: 'https://www.syncfusion.com/succinctly-free-ebooks/aspnet-web-api-succinctly',
    },
    {
      semana: 14,
      n: 1,
      titulo: '.NET Microservices: Architecture for Containerized .NET Applications',
      autor: 'Cesar de la Torre, Bill Wagner y Mike Rousos',
      url: 'https://infobooks.org/pdfview/net-microservices-architecture-for-containerized-net-applications-cesar-de-la-torre-bill-wagner-and-mike-rousos-16260/',
    },
    {
      semana: 14,
      n: 2,
      titulo: 'Domain-Driven Design Quickly',
      autor: 'Abel Avram y Floyd Marinescu',
      url: 'https://ebel-kliniken.com/fileadmin/user_upload/demo/dokument-2.pdf',
    },
    {
      semana: 14,
      n: 3,
      titulo: 'Introduction to Docker',
      autor: 'Bobby Iliev',
      url: 'https://github.com/bobbyiliev/introduction-to-docker-ebook',
    },
    {
      semana: 14,
      n: 4,
      titulo: 'Kubernetes for Full-Stack Developers',
      autor: 'Jamon Camisso, Hanif Jetha y Katherine Juell',
      url: 'https://infobooks.org/pdfview/kubernetes-for-full-stack-developers-jamon-camisso-hanif-jetha-and-katherine-juell-16257/',
    },
    {
      semana: 14,
      n: 5,
      titulo: 'Site Reliability Engineering: How Google Runs Production Systems',
      autor: 'Betsy Beyer, Chris Jones, Jennifer Petoff y Niall Richard Murphy',
      url: 'https://ebooks.karbust.me/Technology/Site%20Reliability%20Engineering%20-%20How%20Google%20Runs%20Production%20Systems%20-%20Betsy%20Beyer,%20Chris%20Jones,%20Jennifer%20Petoff,%20Niall%20Richard%20Murphy%20-%20O’Reilly%20Media%20(2016).pdf',
    },
    {
      semana: 15,
      n: 1,
      titulo: 'Building Secure and Reliable Systems',
      autor:
        'Heather Adkins, Betsy Beyer, Paul Blankinship, Piotr Lewandowski, Ana Oprea y Adam Stubblefield',
      url: 'https://google.github.io/building-secure-and-reliable-systems/raw/pr01.html',
    },
    {
      semana: 15,
      n: 2,
      titulo: 'Use The Index, Luke: A Guide to Database Performance',
      autor: 'Markus Winand',
      url: 'https://use-the-index-luke.com/',
    },
    {
      semana: 15,
      n: 3,
      titulo: 'Database Design (2nd Edition)',
      autor: 'Adrienne Watt y Nelson Eng',
      url: 'https://opentextbc.ca/dbdesign01/',
    },
    {
      semana: 15,
      n: 4,
      titulo: 'Domain-Driven Design Reference: Definitions and Pattern Summaries',
      autor: 'Eric Evans',
      url: 'https://domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf',
    },
    {
      semana: 15,
      n: 5,
      titulo:
        'The Architecture of Open Source Applications, Volume II: Structure, Scale, and a Few More Fearless Hacks',
      autor: 'Amy Brown y Greg Wilson',
      url: 'https://aosabook.org/en/index.html',
    },
  ];

  const viewport = document.querySelector('#librosViewport');
  const container = document.querySelector('#librosContainer');
  const prevBtn = document.querySelector('#librosPrev');
  const nextBtn = document.querySelector('#librosNext');
  if (!viewport || !container || typeof EmblaCarousel === 'undefined') return;

  const pad = (value) => String(value).padStart(2, '0');

  container.innerHTML = libros
    .map((libro) => {
      const semana = pad(libro.semana);
      const src = BASE + 'Semana_' + semana + '_Libro_' + pad(libro.n) + '.' + EXT;
      return `
      <div class="libros-slide">
        <a class="libro-card" href="${libro.url}" target="_blank" rel="noopener" draggable="false" aria-label="${libro.titulo}">
          <div class="libro-cover">
            <i class="ri-book-2-line"></i>
            <img src="${src}" alt="Carátula de ${libro.titulo}" loading="lazy" draggable="false" onerror="this.remove()">
          </div>
          <div class="libro-info">
            <span class="libro-semana">Semana ${semana}</span>
            <h3 class="libro-title">${libro.titulo}</h3>
            <p class="libro-autor">${libro.autor}</p>
          </div>
        </a>
      </div>`;
    })
    .join('');

  const autoplay = EmblaCarouselAutoplay({
    delay: 2500,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  });

  const embla = EmblaCarousel(
    viewport,
    {
      loop: true,
      align: 'start',
      dragFree: true,
      slidesToScroll: 1,
    },
    [autoplay]
  );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    autoplay.stop();
  }

  embla.on('pointerDown', () => viewport.classList.add('is-dragging'));
  embla.on('pointerUp', () => viewport.classList.remove('is-dragging'));

  if (prevBtn) prevBtn.addEventListener('click', () => embla.scrollPrev());
  if (nextBtn) nextBtn.addEventListener('click', () => embla.scrollNext());
})();
