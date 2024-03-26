import './homepageComponents.css'
import gradientsArray from '@/app/gradientsArray'

export default function HomePageText() {
    return (
        <div className='homepage-text'>
            <h1 className="homepage-text__title"
                style={{
                    backgroundImage: `linear-gradient(-60deg,${gradientsArray[Math.floor(Math.random() * gradientsArray.length)].colors})`
                }}>
                React Gradeints
            </h1>
        </div>
    )
}
