import pants1 from '../../imports/_____1.png';
import pants2 from '../../imports/_____2.png';
import pants3 from '../../imports/_____3.png';
import woolShirt from '../../imports/______.png';
import linenShirt from '../../imports/______-2.png';
import beltBag from '../../imports/______-1.jpg';
import messenger from '../../imports/_______-2.jpg';
import messengerXL from '../../imports/_______-3.jpg';

export interface ProductImageData {
  cover: string;
  gallery: string[];
  bgColor: string;
}

// Product IDs:
// 1 = Сумка-мессенджер
// 2 = Сумка на пояс
// 3 = Сумка-мессенджер XL
// 4 = Шерстяные брюки
// 5 = Шерстяная рубашка
// 6 = Льняная рубашка
export const productImageMap: Record<number, ProductImageData> = {
  1: {
    cover: messenger,
    gallery: [messenger],
    bgColor: '#e8e4dd',
  },
  2: {
    cover: beltBag,
    gallery: [beltBag],
    bgColor: '#e8e4dd',
  },
  3: {
    cover: messengerXL,
    gallery: [messengerXL],
    bgColor: '#e8e4dd',
  },
  4: {
    cover: pants1,
    gallery: [pants1, pants2, pants3],
    bgColor: '#e8e4dd',
  },
  5: {
    cover: woolShirt,
    gallery: [woolShirt],
    bgColor: '#2a2a2a',
  },
  6: {
    cover: linenShirt,
    gallery: [linenShirt],
    bgColor: '#2a2a2a',
  },
};
