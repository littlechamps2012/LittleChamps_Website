const camps = [];
function addCamp(c) {
  camps.push([c.name, c.dates.join('<br>'), c.price, '', c.link, c.type, c.duration, c.age, c]);
}

// One line per camp. Each needs a file with the same name.
[
  'manali snow trails','dharamshala','panchgani', 'pench','dandeli', 'Andaman and Nicobar'
].forEach(file => document.write(`<script src="${file}.js"><\/script>`));