
function toggleMenu(){document.getElementById('nav').classList.toggle('open')}
function fakeSearch(){
  const v=document.getElementById('siteSearch')?.value || 'fertility';
  alert('Search demo: showing resources related to "'+v+'".');
}
function newsletter(e){e.preventDefault();document.getElementById('newsletterMsg').textContent='Thank you. You are subscribed.'}
function showAssessment(e){e.preventDefault();document.getElementById('assessmentResult').textContent='Sample result: Your fertility profile is ready. Recommended next step: explore ovulation tracking and speak with an expert if needed.'}
function demoLogin(e){e.preventDefault();document.getElementById('loginResult').textContent='Demo login successful. Dashboard access can be connected in Phase 2.'}
function contactSubmit(e){e.preventDefault();document.getElementById('contactResult').textContent='Thanks. Your message has been received.'}
