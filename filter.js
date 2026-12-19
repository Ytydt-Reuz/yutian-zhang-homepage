document.addEventListener('DOMContentLoaded', function () {
  var scopeButtons = document.querySelectorAll('.pub-scope button');
  var topicButtons = document.querySelectorAll('.pub-topics button');
  var papers = document.querySelectorAll('.paper');
  var scope = 'selected';
  var topic = 'all';

  function update() {
    papers.forEach(function (paper) {
      var topics = (paper.getAttribute('data-topics') || '').split(' ');
      var inScope = scope === 'all' || paper.getAttribute('data-selected') === 'true';
      var inTopic = topic === 'all' || topics.indexOf(topic) !== -1;
      paper.classList.toggle('hidden', !(inScope && inTopic));
    });
  }

  scopeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      scope = button.getAttribute('data-scope');
      scopeButtons.forEach(function (other) { other.classList.toggle('active', other === button); });
      update();
    });
  });

  topicButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      topic = button.getAttribute('data-filter');
      topicButtons.forEach(function (other) { other.classList.toggle('active', other === button); });
      update();
    });
  });

  update();
});
