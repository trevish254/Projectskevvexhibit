const previewDialog = document.querySelector('.ls-preview-dialog');
const previewFrame = document.querySelector('#ls-preview-frame');
const previewTitle = document.querySelector('#ls-preview-title');
const previewClose = document.querySelector('.ls-preview-close');

if (previewDialog && previewFrame && previewTitle && previewClose) {
  document.querySelectorAll('.ls-template-card[data-preview-url]').forEach((card) => {
    card.addEventListener('click', () => {
      const projectName = card.querySelector('.ls-template-meta b')?.textContent.trim() || 'Project preview';
      previewTitle.textContent = projectName;
      previewFrame.title = `${projectName} project preview`;
      previewFrame.src = card.dataset.previewUrl;
      previewDialog.showModal();
    });
  });

  previewClose.addEventListener('click', () => previewDialog.close());
  previewDialog.addEventListener('click', (event) => {
    if (event.target === previewDialog) previewDialog.close();
  });
  previewDialog.addEventListener('close', () => previewFrame.removeAttribute('src'));
}
