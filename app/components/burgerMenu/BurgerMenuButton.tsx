'use client'

interface BurgerMenuProps {
    setShow: Function,
    show: boolean
}
export default function BurgerMenuButton({ show, setShow }: BurgerMenuProps) {
    return (
        <div className='burger-menu__open' onClick={() => setShow(!show)}>
            <span className={`burger-menu__open-item ${show && ('--deg-45')}`}></span>
            <span className={`burger-menu__open-item ${show && ('--hidden')}`}></span>
            <span className={`burger-menu__open-item ${show && ('--deg45')}`}></span>
        </div>
    )
}
