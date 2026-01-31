from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .models import Post, Comment
from .serializers import (
    PostSerializer,
    PostCreateSerializer,
    PostListSerializer,
    CommentSerializer,
    CommentCreateSerializer,
)

User = get_user_model()


class PostViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gerenciar Posts/Tweets
    """
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_serializer_class(self):
        if self.action == 'create':
            return PostCreateSerializer
        elif self.action == 'list':
            return PostListSerializer
        return PostSerializer

    def perform_create(self, serializer):
        """Atribuir o autor do post ao usuário autenticado"""
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def like(self, request, pk=None):
        """Curtir um post"""
        post = self.get_object()
        if post.liked_by.filter(pk=request.user.pk).exists():
            return Response(
                {'detail': 'Você já curtiu este post.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        post.liked_by.add(request.user)
        serializer = self.get_serializer(post, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def unlike(self, request, pk=None):
        """Descurtir um post"""
        post = self.get_object()
        post.liked_by.remove(request.user)
        serializer = self.get_serializer(post, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def feed(self, request):
        """Feed de posts dos usuários que o usuário segue"""
        following_users = request.user.following.all()
        posts = Post.objects.filter(author__in=following_users).order_by('-created_at')
        page = self.paginate_queryset(posts)
        if page is not None:
            serializer = self.get_serializer(page, many=True, context={'request': request})
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(posts, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def trending(self, request):
        """Posts mais curtidos (tendências)"""
        from django.db.models import Count
        posts = Post.objects.annotate(
            likes_count=Count('liked_by')
        ).order_by('-likes_count', '-created_at')[:20]
        page = self.paginate_queryset(posts)
        if page is not None:
            serializer = self.get_serializer(page, many=True, context={'request': request})
            return self.get_paginated_response(serializer.data)
        serializer = self.get_serializer(posts, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def comment(self, request, pk=None):
        """Adicionar comentário a um post"""
        post = self.get_object()
        serializer = CommentCreateSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(post=post, author=request.user)
            return Response(
                CommentSerializer(serializer.instance, context={'request': request}).data,
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def destroy(self, request, *args, **kwargs):
        """Deletar um post (apenas o autor)"""
        post = self.get_object()
        if post.author != request.user:
            return Response(
                {'detail': 'Você não pode deletar o post de outro usuário.'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)

    def update(self, request, *args, **kwargs):
        """Atualizar um post (apenas o autor)"""
        post = self.get_object()
        if post.author != request.user:
            return Response(
                {'detail': 'Você não pode editar o post de outro usuário.'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)


class CommentViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gerenciar Comentários
    """
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_serializer_class(self):
        if self.action == 'create':
            return CommentCreateSerializer
        return CommentSerializer

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def like(self, request, pk=None):
        """Curtir um comentário"""
        comment = self.get_object()
        if comment.liked_by.filter(pk=request.user.pk).exists():
            return Response(
                {'detail': 'Você já curtiu este comentário.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        comment.liked_by.add(request.user)
        serializer = self.get_serializer(comment, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def unlike(self, request, pk=None):
        """Descurtir um comentário"""
        comment = self.get_object()
        comment.liked_by.remove(request.user)
        serializer = self.get_serializer(comment, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

    def destroy(self, request, *args, **kwargs):
        """Deletar um comentário (apenas o autor)"""
        comment = self.get_object()
        if comment.author != request.user:
            return Response(
                {'detail': 'Você não pode deletar o comentário de outro usuário.'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().destroy(request, *args, **kwargs)

    def update(self, request, *args, **kwargs):
        """Atualizar um comentário (apenas o autor)"""
        comment = self.get_object()
        if comment.author != request.user:
            return Response(
                {'detail': 'Você não pode editar o comentário de outro usuário.'},
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)
