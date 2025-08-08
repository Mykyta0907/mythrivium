export async function GET () {
    const gallery = [
        {
            name: 'Cyber Girls',
            images: ["/images/gallery/cyber-girls/cyber girls 1.png","/images/gallery/cyber-girls/cyber girls 2.png","/images/gallery/cyber-girls/cyber girls 3.png","/images/gallery/cyber-girls/cyber girls 4.png","/images/gallery/cyber-girls/cyber girls 5.png","/images/gallery/cyber-girls/cyber girls 6.png"],
            id: '1'

        },
        {
            name: 'Cyko',
            images: ["/images/gallery/cyko/cyko 1.png", "/images/gallery/cyko/cyko 2.png", "/images/gallery/cyko/cyko 3.png", "/images/gallery/cyko/cyko 4.png", "/images/gallery/cyko/cyko 5.png", "/images/gallery/cyko/cyko 6.png"],
            id: '2'
        },
        {
            name: 'Kittens',
            images: ["/images/gallery/kittens/kittens 1.png", "/images/gallery/kittens/kittens 2.png", "/images/gallery/kittens/kittens 3.png", "/images/gallery/kittens/kittens 4.png", "/images/gallery/kittens/kittens 5.png", "/images/gallery/kittens/kittens 6.png"],
            id: '3'
        },
        {
            name: 'Mentals',
            images: ["/images/gallery/mentals/mentals 1.png", "/images/gallery/mentals/mentals 2.png", "/images/gallery/mentals/mentals 3.png", "/images/gallery/mentals/mentals 4.png", "/images/gallery/mentals/mentals 5.png", "/images/gallery/mentals/mentals 6.png"],
            id: '4'
        },
        {
            name: 'Doomsday',
            images: ["/images/gallery/doomsday/doomsday 1.png", "/images/gallery/doomsday/doomsday 2.png", "/images/gallery/doomsday/doomsday 3.png", "/images/gallery/doomsday/doomsday 4.png", "/images/gallery/doomsday/doomsday 5.png", "/images/gallery/doomsday/doomsday 6.png"],
            id: '5'
        },
        {
            name: 'Bulldogs',
            images: ["/images/gallery/bulldogs/bulldogs 1.png", "/images/gallery/bulldogs/bulldogs 2.png", "/images/gallery/bulldogs/bulldogs 3.png", "/images/gallery/bulldogs/bulldogs 4.png", "/images/gallery/bulldogs/bulldogs 5.png", "/images/gallery/bulldogs/bulldogs 6.png"],
            id: '6'
        },
    ];

    return new Response(JSON.stringify(gallery));
}