import { useSelector } from "react-redux";
import s from "./Pictures.module.css";
import { selectPictures } from "../../store/pictures/selectors";

export const Pictures = () => {
  const pictures = useSelector(selectPictures);
  console.log(pictures);

  return (
    <div className={s.pictures}>
      <h2 className={s.picturesTitle}>Open Deals</h2>
      <ul className={s.picturesList}>
        {pictures.map((picture) => (
          <li className={s.pictureCard} key={picture.id}>
            <img
              className={s.img}
              src={picture.src}
              alt={picture.alt}
              width={630}
              height={400}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
