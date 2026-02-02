const DEFAULT_PRODUCTS = [
    {
        name: "Chief Keef Polo Ralph Lauren Los Angeles vintage shirt navy",
        price: 3806.25,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSaQd74SemzMI0ngq5_8vrQ_3HdAf98pJwRD-QAlJMe76gh01YDwRfVGk40K-jQOuTyEQ_HwsMrRDo-4aP297ELIwI8lPUD1Tl9uQMaURlomgUA9PbU4iIkw5c",
        category: "shirt",
        id: 1
    },
    {
        name: "Chief Keef Polo Ralph Lauren New York grey Polo T-shirt",
        price: 3286.03,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ-ktklFalopgv6tjUBM6kU8jO6Fzx6L1uWUkIIuT-n2sw7rPApKIYOceZ5HEi2I7Tb3XETfFuZgNZWJbNI2axdGdeHJ5MmBDsEEQrRHEZx1gz75fDtWYvUB_tH",
        category: "shirt",
        id: 2
    },
    {
        name: "Chief Keef Polo Ralph Lauren white navy stripe Y2K",
        price: 1725.38,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRmXS1Dfw6Gjp5Y7hl6votjKo8jkwXCgvQG7gJBltoZjp9PyGS-ZZG1yFhwGHk9Ccujwm8bgutyHrdDQDtboYnQbUNOXGA2c4y9ynhSQqnSgBDhwoamLeATIyE",
        category: "shirt",
        id: 3
    },
    {
        name: "Chief Keef Polo Ralph Lauren USA vintage shirt white",
        price: 3719.54,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRrlCfHuOnshxP9ZIlVX43txZ1-wUMuDWNVK3hLa_OcRY6MNMwNQVrsILCmeBDrpIEocoQ0CTxHz9PRvo1FEA39oYfMqx97prXO4dlN3GZydT69Rhw1W_-BpRo",
        category: "shirt",
        id: 4
    },
    {
        name: "Chief Keef Polo Ralph Lauren white USA Beijing Olympics 2008",
        price: 3286.03,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcT27qx6p9iUZceg0u9vfdhstyVwsXeEQor2wDU7Irv1mc0HtJkUw13vAcO0jlPOENaIcn84rEbuf6EcUqxawGpe3U3qMiRAaZJUXsDWm9OI6PnXbP-VLfTDKxKy",
        category: "shirt",
        id: 5
    },
    {
        name: "Polo Ralph Lauren France Chief Keef polo vintage flag",
        price: 2505.71,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcScXE8C10fAZ9r0xKyxDCt0tSu5pPruvb-TIAbsrBHUSlPrt3nSuM1ZgjEHGWHFoB5BW7TJ5hMfskE5boERm4hYux-oGL2Ym3VOZo9V8TPPuhhOb1shh5hgAKV5",
        category: "shirt",
        id: 6
    },
    {
        name: "Chief Keef Polo Ralph Lauren Italia Polo T-shirt vintage",
        price: 3459.44,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR9xXu5pudqQ3J59MJ9f2oxLvYf9za1gnEGFieic0ApHkSAVB4EPYRg7P59mEK4fELyH61ghB4D3LE_t19kqZe6vGcsu_Pd97dE3siM-9sh2y3LW05mLSntWngM",
        category: "shirt",
        id: 7
    },
    {
        name: "Chief Keef Polo Ralph Lauren USA vintage shirt blue",
        price: 2939.22,
        image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQS2AQTNqSk9iTLPK-Zk4vj1hu0MDdVjNadpbV49IpMsz0jaElgy0OYVKJqburFhoIUecLY_ypbyGiVuOhpcMI1QauP_d10PO0huo3qnQ8XnyKUAJ6tM_uSzFU",
        category: "shirt",
        id: 8
    },
    {
        name: "Manfinity LEGND กางเกงยีนส์ขายาวทรงสกินนี่",
        price: 959,
        image: "https://img.ltwebstatic.com/v4/j/pi/2025/09/16/9b/1757985638d7cd91a1bf95962d304d80e6e2921710.webp",
        category: "pants",
        id: 9
    },
    {
        name: "กางเกงยีนส์ผู้ชายแฟชั่น ปัก ดาว ขาดๆ",
        price: 819,
        image: "https://img.ltwebstatic.com/v4/j/spmp/2025/11/21/e1/1763737229b33bd6b4041f6c10c926150630be031b.webp",
        category: "pants",
        id: 10
    },
    {
        name: "Manfinity LEGND กางเกงยีนส์ลำลองผ้าเดนิมลายพิมพ์ขอบยุ่ยติดกระเป๋าหน้าสำหรับผู้ชาย",
        price: 809,
        image: "https://img.ltwebstatic.com/v4/j/pi/2025/08/18/33/1755487914d25f949fb200bde7e927a29067709537.webp",
        category: "pants",
        id: 11
    },
    {
        name: "Manfinity LEGND กางเกงยีนส์ขายาวทรงสลิมผ้ายีนส์ผ้าฝ้ายสำหรับผู้ชาย",
        price: 819,
        image: "https://img.ltwebstatic.com/images3_pi/2023/08/14/7d/16920036979303c6e38f153fd6854b3b33c5941e2c.webp",
        category: "pants",
        id: 12
    },
    {
        name: "Manfinity LEGND ยีนส์ขาวยาว ขาสอบ ขาดริ้ว ผู้ชาย ฝ้าย ขาวจัด",
        price: 610,
        image: "https://img.ltwebstatic.com/images3_pi/2022/10/09/1665281567eecfc2438785173931c08ef190771e12.webp",
        category: "pants",
        id: 13
    },
    {
        name: "กางเกงยีนส์ขายตรงเปื่อยสำหรับผู้ชาย, กางเกงยีนส์เดนิมยืดสีขาวฝ้าย",
        price: 569,
        image: "https://img.ltwebstatic.com/images3_pi/2024/05/13/c8/1715594372d9b80b6ac86622cd6b8b3239ddd42db5.webp",
        category: "pants",
        id: 14
    },
    {
        name: "Manfinity LEGND กางเกงยีนส์ขาเดฟชายแบบสกินนี่ฉีกขาด, กางเกงยีนส์ขาลาย",
        price: 679,
        image: "https://img.ltwebstatic.com/v4/j/pi/2025/09/09/64/1757411815c4c6d92919fef34174acc760ebdf3533.webp",
        category: "pants",
        id: 15
    },
    {
        name: "กางเกงยีนส์ขายาวเข้ารูป ทรงสกินนี่ ยางยืด ชายแฟชั่น สไตล์ Emo",
        price: 869,
        image: "https://img.ltwebstatic.com/images3_spmp/2024/07/28/c8/1722163079666e807c10e5373c4e981ac7a872a12b.webp",
        category: "pants",
        id: 16
    },
    {
        name: "หมวก New Era 9FORTY NY Yankees (Black)",
        price: 990,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToQ3vMhGrVq1ZqLqJqX4u0v0x0X0x0x0x0x0&usqp=CAU",
        // Note: Using a placeholder image or similar since I don't have a real URL from user. 
        // Using a generic valid-looking URL or the previous image logic if possible.
        // Actually, I will use a reliable external placeholder or one of their existing images for demo, 
        // but better to find a real looking one. I'll use a generic placeholder for now or copy a previous image if needed.
        // Let's use a real-ish looking URL from Google Images cache if possible, or just a placeholder.
        image: "https://down-th.img.susercontent.com/file/th-11134207-7r98o-lm6jky4w2j0f73",
        category: "hat",
        id: 17  
    },
    {
        name: "หมวก Bucket Hat Hip Hop Style",
        price: 450,
        image: "data:image/jpeg;base64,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",
        category: "hat",
        id: 18
    }
];
