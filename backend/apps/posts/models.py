from django.db import models
from django.contrib.auth import get_user_model
from django.utils.translation import gettext_lazy as _

User = get_user_model()


class Post(models.Model):
    """
    Modelo para Posts/Tweets
    """
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='posts',
        verbose_name="Autor"
    )
    content = models.TextField(max_length=280, verbose_name="Conteúdo")
    image = models.ImageField(
        upload_to='post_images/',
        blank=True,
        null=True,
        verbose_name="Imagem"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Atualizado em")
    liked_by = models.ManyToManyField(
        User,
        related_name='liked_posts',
        blank=True,
        verbose_name="Curtido por"
    )

    class Meta:
        verbose_name = _("Post")
        verbose_name_plural = _("Posts")
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.author.username} - {self.content[:50]}"

    def get_likes_count(self):
        """Obter quantidade de curtidas"""
        return self.liked_by.count()

    def get_comments_count(self):
        """Obter quantidade de comentários"""
        return self.comments.count()

    def is_liked_by(self, user):
        """Verificar se um usuário curtiu o post"""
        return self.liked_by.filter(pk=user.pk).exists()


class Comment(models.Model):
    """
    Modelo para Comentários em Posts
    """
    post = models.ForeignKey(
        Post,
        on_delete=models.CASCADE,
        related_name='comments',
        verbose_name="Post"
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='comments',
        verbose_name="Autor"
    )
    content = models.TextField(max_length=280, verbose_name="Conteúdo")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Atualizado em")
    liked_by = models.ManyToManyField(
        User,
        related_name='liked_comments',
        blank=True,
        verbose_name="Curtido por"
    )

    class Meta:
        verbose_name = _("Comentário")
        verbose_name_plural = _("Comentários")
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.author.username} - {self.content[:50]}"

    def get_likes_count(self):
        """Obter quantidade de curtidas"""
        return self.liked_by.count()

    def is_liked_by(self, user):
        """Verificar se um usuário curtiu o comentário"""
        return self.liked_by.filter(pk=user.pk).exists()
