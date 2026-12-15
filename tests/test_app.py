
import unittest
import os

# Get project folder path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class InventoryTest(unittest.TestCase):

    def test_html_file(self):
        self.assertTrue(os.path.exists(
            os.path.join(BASE_DIR, "index.html")
        ))

    def test_css_file(self):
        self.assertTrue(os.path.exists(
            os.path.join(BASE_DIR, "style.css")
        ))

    def test_js_file(self):
        self.assertTrue(os.path.exists(
            os.path.join(BASE_DIR, "app.js")
        ))

    def test_product_form(self):
        with open(os.path.join(BASE_DIR, "index.html"), encoding="utf-8") as f:
            content = f.read()

        self.assertIn('id="productForm"', content)
        self.assertIn('id="productName"', content)
        self.assertIn('id="productId"', content)

    def test_inventory_functions(self):
        with open(os.path.join(BASE_DIR, "app.js"), encoding="utf-8") as f:
            content = f.read()

        self.assertIn("saveProducts", content)
        self.assertIn("renderProducts", content)
        self.assertIn("editProduct", content)
        self.assertIn("deleteProduct", content)

    def test_local_storage(self):
        with open(os.path.join(BASE_DIR, "app.js"), encoding="utf-8") as f:
            content = f.read()

        self.assertIn("localStorage", content)
        self.assertIn("STORAGE_KEY", content)


if __name__ == "__main__":
    unittest.main()
