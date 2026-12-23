import { Link } from 'react-router'
import { otherCategories, ownCategories } from '../../data/categories'
import { navItems } from '../../data/navigation'
import { paths } from '../../lib/paths'
import { Chevron } from '../Icon'
import { CloseButton, Modal } from '../Modal'
import { AboutLinks, CategoryLinks, GalleryLinks } from './SubMenus'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <Modal id="menu" label="Menu" open={open} onClose={onClose}>
      <div className="dialog-head">
        <svg width="142" height="52" aria-hidden="true">
          <use href="#lock" />
        </svg>
        <CloseButton onClick={onClose} />
      </div>
      <div
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) onClose()
        }}
      >
        {navItems.map((item) =>
          item.hasMenu ? (
            <details key={item.id} open={item.id === 'products'}>
              <summary>
                {item.name}
                <Chevron large />
              </summary>
              <div className="sub-links">
                {item.id === 'products' ? (
                  <>
                    <Link className="group-title" to={paths.productGroup('our-brand-products')}>
                      Our Brand Products
                    </Link>
                    <CategoryLinks categories={ownCategories} />
                    <Link className="group-title" to={paths.productGroup('another-brand-products')}>
                      Another Brand Products
                    </Link>
                    <CategoryLinks categories={otherCategories} />
                  </>
                ) : (
                  <>
                    <Link className="group-title" to={item.path}>
                      All of {item.name}
                    </Link>
                    {item.id === 'gallery' ? <GalleryLinks /> : <AboutLinks />}
                  </>
                )}
              </div>
            </details>
          ) : (
            <Link key={item.id} className="top-link" to={item.path}>
              {item.name}
            </Link>
          ),
        )}
      </div>
    </Modal>
  )
}
