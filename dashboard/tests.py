from django.test import TestCase
from django.urls import reverse


class DashboardPageTests(TestCase):
    def setUp(self):
        self.response = self.client.get(reverse('dashboard:index'))

    def test_extends_base_layout(self):
        self.assertEqual(self.response.status_code, 200)
        self.assertTemplateUsed(self.response, 'base.html')
        self.assertContains(self.response, 'id="sidebar"')

    def test_page_sets_its_own_title(self):
        self.assertContains(self.response, '<title>Dashboard · Gamify</title>', html=True)

    def test_loads_htmx_with_csrf_token(self):
        self.assertContains(self.response, 'django_htmx/htmx-2.min.js')
        self.assertContains(self.response, 'X-CSRFToken')
