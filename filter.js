document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('.pub-filters button');
  var papers = document.querySelectorAll('.paper');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var topic = button.getAttribute('data-filter');
      buttons.forEach(function (other) { other.classList.toggle('active', other === button); });
      papers.forEach(function (paper) {
        var topics = (paper.getAttribute('data-topics') || '').split(' ');
        paper.classList.toggle('hidden', topic !== 'all' && topics.indexOf(topic) === -1);
      });
    });
  });
});
