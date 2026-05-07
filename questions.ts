import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Who was the first Sikh Guru and the founder of Sikhism?",
    options: ["Guru Angad Dev Ji", "Guru Nanak Dev Ji", "Guru Arjan Dev Ji", "Guru Gobind Singh Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Nanak Dev Ji (1469–1539) was the founder of Sikhism and the first of the ten Sikh Gurus. He traveled far and wide teaching people the message of one God (Ik Onkar) and that truth, social justice, and selfless service are the highest virtues."
  },
  {
    id: 2,
    question: "Which Guru introduced the 'Gurmukhi' script and standardized it for writing the Punjabi language?",
    options: ["Guru Nanak Dev Ji", "Guru Ram Das Ji", "Guru Angad Dev Ji", "Guru Amar Das Ji"],
    correctAnswerIndex: 2,
    explanation: "Guru Angad Dev Ji, the second Guru, standardized the Gurmukhi script. This was a revolutionary step as it made religious and educational texts accessible to the common people, breaking the monopoly of the priestly class over sacred knowledge."
  },
  {
    id: 3,
    question: "Who established the institution of 'Langar' (community kitchen) where everyone sits on the floor to eat together regardless of caste or creed?",
    options: ["Guru Nanak Dev Ji", "Guru Amar Das Ji", "Guru Ram Das Ji", "Guru Arjan Dev Ji"],
    correctAnswerIndex: 0,
    explanation: "While Guru Nanak Dev Ji started the concept of Langar, it was Guru Amar Das Ji who made it mandatory that anyone wishing to see him must first eat in the Langar (Pehle Pangat, Phiche Sangat). This served to eliminate caste distinctions."
  },
  {
    id: 4,
    question: "Which Guru founded the city of Amritsar and started the construction of the Harmandir Sahib (Golden Temple)?",
    options: ["Guru Ram Das Ji", "Guru Arjan Dev Ji", "Guru Tegh Bahadur Ji", "Guru Har Krishan Ji"],
    correctAnswerIndex: 0,
    explanation: "Guru Ram Das Ji, the fourth Guru, founded the city of Amritsar (originally called Ramdaspur) and excavated the holy pool (Sarovar). He designed the foundation of the city as a center for trade and spirituality."
  },
  {
    id: 5,
    question: "Who compiled the Adi Granth, the first official edition of the Sikh scripture, and installed it in the Harmandir Sahib?",
    options: ["Guru Ram Das Ji", "Guru Arjan Dev Ji", "Guru Gobind Singh Ji", "Guru Angad Dev Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Arjan Dev Ji, the fifth Guru, compiled the Adi Granth in 1604. He included the hymns of the previous Gurus and also those of Hindu and Muslim saints like Kabir, Ravidas, and Sheikh Farid, emphasizing universality."
  },
  {
    id: 6,
    question: "Which Guru was the first Sikh Guru to be martyred, standing up for religious freedom?",
    options: ["Guru Tegh Bahadur Ji", "Guru Hargobind Ji", "Guru Arjan Dev Ji", "Guru Gobind Singh Ji"],
    correctAnswerIndex: 2,
    explanation: "Guru Arjan Dev Ji was the first Sikh Guru to be martyred. He was executed by the Mughal Emperor Jahangir for his refusal to change the Adi Granth and for his growing influence, which was seen as a threat to the state."
  },
  {
    id: 7,
    question: "Which Guru introduced the concept of 'Miri-Piri' (Temporal and Spiritual authority) and donned two swords?",
    options: ["Guru Hargobind Ji", "Guru Har Rai Ji", "Guru Har Krishan Ji", "Guru Gobind Singh Ji"],
    correctAnswerIndex: 0,
    explanation: "Guru Hargobind Ji, the sixth Guru, introduced Miri (temporal power) and Piri (spiritual power). He built the Akal Takht (Throne of the Timeless One) in Amritsar as a seat of temporal authority for the Sikh community."
  },
  {
    id: 8,
    question: "Which Guru is known as 'Hind-di-Chadar' (The Shield of India) for sacrificing his life to protect the religious freedom of Kashmiri Brahmins?",
    options: ["Guru Arjan Dev Ji", "Guru Tegh Bahadur Ji", "Guru Gobind Singh Ji", "Guru Har Rai Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Tegh Bahadur Ji, the ninth Guru, sacrificed his life in Delhi to defend the right of Kashmiri Hindus to practice their religion, setting a unique example of sacrificing one's life for another's faith."
  },
  {
    id: 9,
    question: "When and where was the Khalsa Panth founded by Guru Gobind Singh Ji?",
    options: ["1699, Anandpur Sahib", "1666, Patna Sahib", "1708, Nanded", "1539, Kartarpur"],
    correctAnswerIndex: 0,
    explanation: "Guru Gobind Singh Ji founded the Khalsa Panth on Vaisakhi day in 1699 at Anandpur Sahib. He initiated the first five Sikhs (Panj Pyare) and gave them the identity of 'Singh' (Lion) and 'Kaur' (Princess)."
  },
  {
    id: 10,
    question: "Who was the last living human Guru of the Sikhs, who declared the Guru Granth Sahib as the eternal Guru?",
    options: ["Guru Tegh Bahadur Ji", "Guru Har Krishan Ji", "Guru Gobind Singh Ji", "Guru Har Rai Ji"],
    correctAnswerIndex: 2,
    explanation: "Guru Gobind Singh Ji was the tenth and last human Guru. Before his passing in 1708, he bestowed the guruship upon the Guru Granth Sahib, declaring that there would be no more human Gurus and the scripture would be the spiritual guide forever."
  },
  {
    id: 11,
    question: "Which Guru is known as 'Bal Guru' (The Child Guru) and passed away at a very young age while serving people during a smallpox epidemic?",
    options: ["Guru Har Rai Ji", "Guru Har Krishan Ji", "Guru Hargobind Ji", "Guru Ram Das Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Har Krishan Ji was only five years old when he became the eighth Guru. He passed away at the age of eight in Delhi while tending to the sick during a smallpox and cholera epidemic."
  },
  {
    id: 12,
    question: "Which Guru emphasizing environment and nature, established several wildlife sanctuaries and gardens?",
    options: ["Guru Har Rai Ji", "Guru Amar Das Ji", "Guru Nanak Dev Ji", "Guru Angad Dev Ji"],
    correctAnswerIndex: 0,
    explanation: "Guru Har Rai Ji, the seventh Guru, was a great lover of nature. He maintained a large botanical garden and a zoo with rare species, and he taught the importance of kindness to all living beings."
  },
  {
    id: 13,
    question: "What are the 'Five Ks' (Panj Kakar) that every baptized Sikh (Khalsa) must wear?",
    options: ["Kesh, Kangha, Kara, Kachera, Kirpan", "Kesh, Kangha, Kada, Kurta, Kirpan", "Kesh, Kamal, Kara, Kachera, Kirpan", "Kesh, Kangha, Kara, Kachi, Kirpan"],
    correctAnswerIndex: 0,
    explanation: "The Five Ks are: Kesh (uncut hair), Kangha (wooden comb), Kara (iron bracelet), Kachera (prescribed undergarment), and Kirpan (ceremonial sword). These signify a Sikh's commitment to the Guru's teachings and the Khalsa code of conduct."
  },
  {
    id: 14,
    question: "Which Guru composed the 'Zafarnama' (Epistle of Victory), a letter written in Persian to the Mughal Emperor Aurangzeb?",
    options: ["Guru Tegh Bahadur Ji", "Guru Gobind Singh Ji", "Guru Arjan Dev Ji", "Guru Hargobind Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Gobind Singh Ji wrote the Zafarnama to Aurangzeb. In it, he rebuked the Emperor for his broken promises and tyranny, while asserting that victory belongs to those who stand by the truth."
  },
  {
    id: 15,
    question: "The 'Anand Sahib' (Song of Bliss) was composed by which Guru?",
    options: ["Guru Nanak Dev Ji", "Guru Ram Das Ji", "Guru Amar Das Ji", "Guru Arjan Dev Ji"],
    correctAnswerIndex: 2,
    explanation: "Guru Amar Das Ji, the third Guru, composed the Anand Sahib. It is recited at the conclusion of all major Sikh ceremonies to express the state of spiritual bliss attained through the Guru's grace."
  },
  {
    id: 16,
    question: "Which Guru started the 'Manji' system to preach and spread the message of Sikhism across different regions?",
    options: ["Guru Nanak Dev Ji", "Guru Amar Das Ji", "Guru Angad Dev Ji", "Guru Ram Das Ji"],
    correctAnswerIndex: 1,
    explanation: "Guru Amar Das Ji established 22 'Manjis' (seats of authority) and appointed representatives (both men and women) to spread the Guru's teachings far and wide, organizing the growing community."
  },
  {
    id: 17,
    question: "Which Guru is credited with the composition of the daily prayer 'Japji Sahib'?",
    options: ["Guru Nanak Dev Ji", "Guru Arjan Dev Ji", "Guru Gobind Singh Ji", "Guru Angad Dev Ji"],
    correctAnswerIndex: 0,
    explanation: "Japji Sahib was composed by Guru Nanak Dev Ji. It is the first prayer in the Guru Granth Sahib and summarizes the core philosophy of Sikhism."
  },
  {
    id: 18,
    question: "Where did Guru Nanak Dev Ji spend the last years of his life, practicing farming and establishing a community?",
    options: ["Amritsar", "Kartarpur", "Anandpur", "Nankana Sahib"],
    correctAnswerIndex: 1,
    explanation: "Guru Nanak Dev Ji established the town of Kartarpur (on the banks of the Ravi River) and spent the final 18 years of his life there, teaching the principles of Kirat Karo (honest work) and Vand Chakko (sharing with others)."
  },
  {
    id: 19,
    question: "Who was the wife of Guru Nanak Dev Ji?",
    options: ["Mata Khivi Ji", "Mata Sulakhni Ji", "Mata Gujri Ji", "Mata Jito Ji"],
    correctAnswerIndex: 1,
    explanation: "Mata Sulakhni Ji was the wife of Guru Nanak Dev Ji. They were married in 1487 and had two sons, Baba Sri Chand and Baba Lakhmi Das."
  },
  {
    id: 20,
    question: "Which Guru was the father of Guru Gobind Singh Ji?",
    options: ["Guru Tegh Bahadur Ji", "Guru Har Rai Ji", "Guru Hargobind Ji", "Guru Arjan Dev Ji"],
    correctAnswerIndex: 0,
    explanation: "Guru Tegh Bahadur Ji was the father of Guru Gobind Singh Ji (born Gobind Rai). After his father's martyrdom, Guru Gobind Singh Ji became the tenth Guru at the age of nine."
  }
];
