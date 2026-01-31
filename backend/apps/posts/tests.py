from django.test import TestCase
from django.contrib.auth import get_user_model
from apps.posts.models import Post, Comment

User = get_user_model()


class UserModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.user2 = User.objects.create_user(
            username='testuser2',
            email='test2@example.com',
            password='testpass123'
        )

    def test_user_creation(self):
        self.assertEqual(self.user.username, 'testuser')
        self.assertTrue(self.user.check_password('testpass123'))

    def test_follow_user(self):
        self.user.follow(self.user2)
        self.assertTrue(self.user.is_following(self.user2))
        self.assertEqual(self.user.get_following_count(), 1)
        self.assertEqual(self.user2.get_followers_count(), 1)

    def test_unfollow_user(self):
        self.user.follow(self.user2)
        self.user.unfollow(self.user2)
        self.assertFalse(self.user.is_following(self.user2))


class PostModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
        self.post = Post.objects.create(
            author=self.user,
            content='Test post'
        )

    def test_post_creation(self):
        self.assertEqual(self.post.content, 'Test post')
        self.assertEqual(self.post.author, self.user)

    def test_post_like(self):
        self.post.liked_by.add(self.user)
        self.assertEqual(self.post.get_likes_count(), 1)
        self.assertTrue(self.post.is_liked_by(self.user))
