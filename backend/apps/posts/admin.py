from django.contrib import admin
from .models import Post, Comment


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('author', 'content', 'get_likes_count', 'get_comments_count', 'created_at')
    list_filter = ('created_at', 'author')
    search_fields = ('author__username', 'content')
    readonly_fields = ('created_at', 'updated_at')

    def get_likes_count(self, obj):
        return obj.get_likes_count()
    get_likes_count.short_description = 'Curtidas'

    def get_comments_count(self, obj):
        return obj.get_comments_count()
    get_comments_count.short_description = 'Comentários'


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ('author', 'post', 'content', 'get_likes_count', 'created_at')
    list_filter = ('created_at', 'author', 'post')
    search_fields = ('author__username', 'content')
    readonly_fields = ('created_at', 'updated_at')

    def get_likes_count(self, obj):
        return obj.get_likes_count()
    get_likes_count.short_description = 'Curtidas'
