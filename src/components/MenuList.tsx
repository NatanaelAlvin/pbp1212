import type{ Menu } from "../types/Menu";

interface MenuListProps {
  menus: Menu[];
  fetchMenus: () => Promise<void>;
  setSelectedMenu: (menu: Menu) => void;
}

const MenuList: React.FC<MenuListProps> = ({
  menus,
  fetchMenus,
  setSelectedMenu,
}) => {
  const handleDelete = async (id?: number) => {
    if (!id) return;

    try {
      await fetch(
        `https://kuis1-pbp.hansyulian.space/api/delete-menu/${id}`,
        {
          method: "DELETE",
        }
      );
      fetchMenus();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div>
      <h2>Daftar Menu</h2>

      {menus.map((menu) => (
        <div
          key={menu.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{menu.nama}</h3>
          <p>{menu.deskripsi}</p>
          <p>Harga: Rp {menu.harga}</p>
          <p>Size: {menu.size}</p>
          <p>Label: {menu.label}</p>
          <p>Kategori: {menu.kategori}</p>

          <button onClick={() => setSelectedMenu(menu)}>Edit</button>
          <button onClick={() => handleDelete(menu.id ? Number(menu.id) : undefined)}>Hapus</button>
        </div>
      ))}
    </div>
  );
};

export default MenuList;
