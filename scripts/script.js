const menuButton = document.querySelector('.style-icon');
const mainNav = document.querySelector('.main-nav');

function toggleMenuNav()
{
  mainNav.classList.toggle('is-clicked');
  menuButton.classList.toggle('is-clicked');

  if(menuButton.classList.contains('is-clicked'))
  {
    menuButton.classList.remove('fa-xmark');
    menuButton.classList.add('fa-bars');
  }
  else 
  {
    menuButton.classList.remove('fa-bars');
    menuButton.classList.add('fa-xmark');
  }
}

function productFavorited()
{
  const favoriteBtn = document.querySelectorAll('.favorite');

  favoriteBtn.forEach(button => {
    button.addEventListener('click', function(){
      button.classList.toggle('is-favorited')
    });
  });
}

function applyShadowToToggledHeader()
{
  const mainHeader = document.querySelector('.main-header');
  
  if(window.scrollY > 0)
  {
    mainHeader.classList.add('is-scrolled');
  }
  else 
  {
    mainHeader.classList.remove('is-scrolled');
  }

}

productFavorited(); 

menuButton.addEventListener('click', toggleMenuNav);
window.addEventListener('scroll', applyShadowToToggledHeader);