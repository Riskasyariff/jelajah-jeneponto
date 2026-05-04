export interface WisataDetail {
    id: string;
    slug: string;
    name: string;
    category: string;
    tagline: string;
    heroImage: string;
    vibes: string[];
    history: string[];
    description: string[];
    location: {
        address: string;
        mapUrl: string; // Embed URL
    };
    bestTimeToVisit: string;
    accessibility: string[];
    facilities: string[];
    gallery: {
        id: string;
        url: string;
        type: "official" | "user";
        author?: string;
    }[];
    testimonials: {
        id: string;
        author: string;
        rating: number;
        text: string;
        date: string;
    }[];
}

export const MOCK_WISATA: WisataDetail[] = [
    {
        id: "tamalulua",
        slug: "air-terjun-tamalulua",
        name: "Air Terjun Tama'lulua",
        category: "Alam",
        tagline: "Keheningan Alam di Jantung Rumbia",
        heroImage: "https://images.unsplash.com/photo-1432405972618-c6b0cfba8673?w=1920&h=1080&fit=crop",
        vibes: ["Adventurous", "Peaceful", "Nature"],
        history: [
            "Secara harafiah, nama Tama'lulua diambil dari penuturan penduduk setempat yang merujuk pada aliran air abadi yang tak pernah surut meski di musim kemarau panjang.",
            "Mitos menyebutkan bahwa air terjun ini dahulu kala merupakan tempat mandinya para dewi yang turun dari nirwana, memberikan berkah kesejukan bagi desa-desa di sekitarnya."
        ],
        description: [
            "Air Terjun Tama'lulua terletak tersembunyi di balik perbukitan hijau Kecamatan Rumbia. Dengan ketinggian mencapai 80 meter, air terjun ini menawarkan panorama spektakuler di mana air jatuh menderu melalui tebing batu kapur yang kokoh.",
            "Trek menuju lokasi cukup menantang, dengan jalan setapak membelah hutan lindung dan perkebunan warga. Udara yang sangat sejuk, jauh berbeda dari pesisir Jeneponto yang panas, membuat tempat ini menjadi eskapisme sempurna.",
            "Di bawah jatuhan air terdapat kolam alami yang menyegarkan, cocok untuk berendam setelah lelah mendaki."
        ],
        location: {
            address: "Desa Rumbia, Kecamatan Rumbia, Kabupaten Jeneponto, Sulawesi Selatan",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15878.851759491871!2d119.8660144!3d-5.4616644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbe7d9ec161aed7%3A0x6b8bc6b5ac7eb7!2sAir%20Terjun%20Tamalulua!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
        },
        bestTimeToVisit: "Mei - Agustus (Musim kemarau untuk trek yang aman)",
        accessibility: ["Trek berjalan kaki ringan", "Tidak direkomendasikan untuk lansia", "Belum ada akses kursi roda"],
        facilities: ["Area Parkir", "Warung Makanan Ringan", "Gazebo Istirahat", "Titik Spot Foto"],
        gallery: [
            { id: "g1", url: "https://images.unsplash.com/photo-1432405972618-c6b0cfba8673?w=800&fit=crop", type: "official" },
            { id: "g2", url: "https://images.unsplash.com/photo-1414450394017-c59fd63884ca?w=800&fit=crop", type: "official" },
            { id: "g3", url: "https://images.unsplash.com/photo-1466033324005-cb624231bca0?w=800&fit=crop", type: "official" },
            { id: "u1", url: "https://images.unsplash.com/photo-1473187140889-cbdfdcf2ea14?w=800&fit=crop", type: "user", author: "Budi Santoso" },
            { id: "u2", url: "https://images.unsplash.com/photo-1507027599049-7437fa867201?w=800&fit=crop", type: "user", author: "Andi Rasyid" }
        ],
        testimonials: [
            {
                id: "t1",
                author: "Ahmad Rizki",
                rating: 5,
                text: "Perjalanan yang sangat menantang tapi terbayarkan oleh cantiknya air terjun! Airnya sangat dingin dan menyegarkan.",
                date: "12 Oct 2024"
            },
            {
                id: "t2",
                author: "Sarah W.",
                rating: 4,
                text: "View sangat bagus, sayangnya akses jalan masih tanah liar, jadi kalau hujan sangat licin.",
                date: "05 Nov 2024"
            }
        ]
    },
    {
        id: "turatea",
        slug: "kampung-adat-turatea",
        name: "Kampung Adat Turatea",
        category: "Budaya",
        tagline: "Menyusuri Jejak Kejayaan Masa Lalu",
        heroImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&h=1080&fit=crop",
        vibes: ["Historic", "Cultural", "Educational"],
        history: [
            "Pusat pemerintahan Kerajaan Binamu berada di wilayah ini. Istana kayu megah serta pusaka-pusaka leluhur dijaga ketat oleh keturunan asli raja-raja Turatea.",
            "Kampung ini menjadi saksi diplomasi masa lampau antara kerajaan-kerajaan besar di semenanjung Sulawesi bagian selatan."
        ],
        description: [
            "Di Kampung Adat Turatea, arsitektur tradisional berupa rumah panggung berbahan dasar kayu ulin berdiri kokoh menghadap utara-selatan, merepresentasikan kosmologi lokal.",
            "Di sini wisatawan dapat melihat proses pembuatan sarung tenun khas Jeneponto yang coraknya sarat makna filosofis.",
            "Tidak jarang pada perayaan hari besar adat, wisatawan disuguhkan tari-tarian tradisional seperti Tari Akkarena atau bahkan pertunjukan kuda menari lokal yang sangat ikonik."
        ],
        location: {
            address: "Kecamatan Binamu, Kabupaten Jeneponto, Sulawesi Selatan",
            mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.585526972!2d119.7!3d-5.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzYnMDAuMCJTIDExOcKwNDInMDAuMCJF!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
        },
        bestTimeToVisit: "Agustus (Sering ada perayaan adat pasca panen kuda & jagung)",
        accessibility: ["Ramah anak dan lansia", "Akses jalan aspal", "Tersedia pemandu lokal"],
        facilities: ["Pusat Informasi", "Pusat Oleh-Oleh", "Toilet Umum", "Musholla", "Area Parkir Luas"],
        gallery: [
            { id: "g1", url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&fit=crop", type: "official" },
            { id: "g2", url: "https://images.unsplash.com/photo-1582216503957-d54df2cc4c98?w=800&fit=crop", type: "official" },
            { id: "u1", url: "https://images.unsplash.com/photo-1558229964-b0401d4a8da4?w=800&fit=crop", type: "user", author: "Nurlela" }
        ],
        testimonials: [
            {
                id: "t1",
                author: "Hendra Gunawan",
                rating: 5,
                text: "Berkesempatan melihat langsung nenek moyang bertenun. Sangat autentik dan edukatif.",
                date: "20 Sep 2024"
            }
        ]
    }
];

export async function getWisataBySlug(slug: string): Promise<WisataDetail | null> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_WISATA.find(w => w.slug === slug) || null;
}
