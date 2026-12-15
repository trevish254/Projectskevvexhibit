document.querySelectorAll('.ot-view-controls button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('.ot-gallery')?.setAttribute('data-layout', button.dataset.layout);
    document.querySelectorAll('.ot-view-controls button').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
  });
});
