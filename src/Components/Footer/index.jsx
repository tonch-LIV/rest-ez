import './Footer.scss';

/**
 * Displays the app footer.
 * @returns {import('react').ReactElement} app footer.
 */
function Footer() {
  return <footer>
    RESTy &copy; Antonio G.P. @ITTP {new Date().getFullYear()}</footer>;
}

export default Footer;