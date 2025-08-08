import first from "@/public/images/services/2 job.png";
import second from "@/public/images/services/Job.png";
import third from "@/public/images/services/Job2.png";
import fourth from "@/public/images/services/509b98965b4b4b32bfef4a000f155d09ff26ed22.png";
import fifth from "@/public/images/services/2ee7cb4c663a426003fccce35285df8a7aa9bb78.png";
import sixth from "@/public/images/services/2eb1d1bb7a134b2233d4478e034da08e0f0cc6cc.png";

const firstList = [
    {
        type: 'image',
        src: first,
        className: 'services-first-art',
        imageClass: 'first-art-photo',
    },
    {
        type: 'text',
        title: '2D art & animation',
        content: [
            'Concept Design -',
            'Illustrations -',
            'UI -',
            'Logo Design -',
            'In-Game Art -',
        ],
    },
    {
        type: 'image',
        src: second,
        className: '',
        imageClass: 'services-art',
    },
    {
        type: 'image',
        src: third,
        className: '',
        imageClass: 'services-art',
    },
];
const secondList = [
    {
        type: 'image',
        src: fourth,
        className: '',
        imageClass: 'services-art',
    },
    {
        type: 'text',
        title: '3D art & animation',
        content: [
            'High Poly Zbrush sculpting -',
            'Modeling/PBR Texturing -',
            '3D Rendering-VRay and -',
            'Environment Design -',
            'Motion Capture -',
        ],
    },
    {
        type: 'image',
        src: fifth,
        className: '',
        imageClass: 'services-art',
    },
    {
        type: 'image',
        src: sixth,
        className: 'services-last-art',
        imageClass: 'last-art-photo',
    },
];

export {
    firstList,
    secondList
}