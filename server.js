const path = require('path');
const express = require('express');
const pug = require('pug');
const ejs = require('ejs');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('pug', pug.__express);
app.engine('ejs', ejs.__express);

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.static(path.join(__dirname, 'public')));

const users = [
  {
    id: 1,
    name: 'Olena Koval',
    email: 'olena.koval@example.com',
    role: 'Project Manager'
  },
  {
    id: 2,
    name: 'Dmytro Shevchenko',
    email: 'dmytro.shevchenko@example.com',
    role: 'Backend Developer'
  },
  {
    id: 3,
    name: 'Iryna Melnyk',
    email: 'iryna.melnyk@example.com',
    role: 'UI/UX Designer'
  }
];

const articles = [
  {
    id: 1,
    title: 'PUG Basics for Express',
    author: 'Olena Koval',
    category: 'Backend',
    excerpt: 'How to render dynamic user pages using PUG in Express applications.',
    content:
      'PUG is an indentation-based template engine that keeps HTML concise. It is useful for server-side rendering and building clear component structures in Express apps.'
  },
  {
    id: 2,
    title: 'EJS Rendering Patterns',
    author: 'Dmytro Shevchenko',
    category: 'Node.js',
    excerpt: 'Practical approach for rendering article lists and details with EJS.',
    content:
      'EJS works with plain HTML and lightweight tags for interpolation and loops. It is a good choice when teams want templates that are close to native HTML.'
  },
  {
    id: 3,
    title: 'Styling Server-rendered Pages',
    author: 'Iryna Melnyk',
    category: 'Frontend',
    excerpt: 'Simple CSS techniques to improve readability and hierarchy of content.',
    content:
      'Even basic server-rendered pages benefit from typography scale, spacing rhythm, and card-based layout. Shared CSS improves consistency across template engines.'
  }
];

app.get('/', (req, res) => {
  res.redirect('/users');
});

app.get('/users', (req, res) => {
  res.render('users/list', {
    title: 'Users (PUG)',
    users
  });
});

app.get('/users/:userId', (req, res) => {
  const userId = Number(req.params.userId);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).render('users/not-found', {
      title: 'User Not Found',
      userId
    });
  }

  return res.render('users/details', {
    title: `${user.name} Details`,
    user
  });
});

app.get('/articles', (req, res) => {
  res.render('articles/list.ejs', {
    title: 'Articles (EJS)',
    articles
  });
});

app.get('/articles/:articleId', (req, res) => {
  const articleId = Number(req.params.articleId);
  const article = articles.find((item) => item.id === articleId);

  if (!article) {
    return res.status(404).render('articles/not-found.ejs', {
      title: 'Article Not Found',
      articleId
    });
  }

  return res.render('articles/details.ejs', {
    title: article.title,
    article
  });
});

app.use((req, res) => {
  res.status(404).render('not-found', {
    title: 'Page Not Found',
    path: req.path
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
