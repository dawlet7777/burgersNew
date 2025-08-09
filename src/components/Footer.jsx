import logoLarge from '../assets/logo-large.svg'
import phoneSvg from '../assets/icons/phone-icon.svg'
import vkIcon from '../assets/icons/vk-icon.png'
import tgIcon from '../assets/icons/telegram-icon.png'

function Footer() {

    return (
        <>
            <footer>
                <div className="container">
                    <div className="footer-top">
                        <a href="#">
                            <img src={logoLarge} alt="logo" />
                        </a>
                        <div className="footer-item">
                            <h3 className='footer-title'>Номер для заказа</h3>
                            <a className='footer-link' href="#">
                                <img src={phoneSvg} alt="phone" />
                                +7(930)833-38-11</a>
                        </div>
                        <div className="footer-item">
                            <h3 className='footer-title'>Мы в соцсетях</h3>
                            <div className="social">
                                <a className='footer-link' href="#">
                                    <img src={vkIcon} alt="vk" />
                                </a>
                                <a className='footer-link' href="#">
                                    <img src={tgIcon} alt="tg" />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="footer-copy"></div>
                    © YouMeal, 2022 <br /> Design: Anastasia Ilina
                </div>
            </footer>
        </>
    )
}

export default Footer 