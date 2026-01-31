from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import URLValidator
from django.utils.translation import gettext_lazy as _


class CustomUser(AbstractUser):
    """
    Modelo customizado de usuário para a aplicação Twitter Clone
    """
    bio = models.TextField(blank=True, null=True, max_length=500, verbose_name="Biografia")
    profile_image = models.ImageField(
        upload_to='profile_images/',
        blank=True,
        null=True,
        verbose_name="Foto de Perfil"
    )
    cover_image = models.ImageField(
        upload_to='cover_images/',
        blank=True,
        null=True,
        verbose_name="Capa do Perfil"
    )
    location = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        verbose_name="Localização"
    )
    website = models.URLField(blank=True, null=True, verbose_name="Website")
    birth_date = models.DateField(blank=True, null=True, verbose_name="Data de Nascimento")
    followers = models.ManyToManyField(
        'self',
        symmetrical=False,
        related_name='following',
        blank=True,
        verbose_name="Seguidores"
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Atualizado em")
    is_verified = models.BooleanField(default=False, verbose_name="Verificado")

    class Meta:
        verbose_name = _("Usuário")
        verbose_name_plural = _("Usuários")
        ordering = ['-created_at']

    def __str__(self):
        return self.get_full_name() or self.username

    def follow(self, user):
        """Seguir um usuário"""
        if user != self:
            self.following.add(user)

    def unfollow(self, user):
        """Deixar de seguir um usuário"""
        self.following.remove(user)

    def is_following(self, user):
        """Verificar se está seguindo um usuário"""
        return self.following.filter(pk=user.pk).exists()

    def get_followers_count(self):
        """Obter quantidade de seguidores"""
        return self.followers.count()

    def get_following_count(self):
        """Obter quantidade de pessoas seguidas"""
        return self.following.count()
