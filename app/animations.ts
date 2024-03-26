export const listVariants = {
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * .2,
            type: 'spring'
        }
    }),
    hidden: { opacity: 0, y: -100 }
}