from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from .models import Post, Like


def home(request):
    posts = Post.objects.all().order_by('-created_at')
    return render(request, 'home.html', {'posts': posts})


@login_required
def create_post(request):
    if request.method == 'POST':
        content = request.POST.get('content')

        Post.objects.create(
            user=request.user,
            content=content
        )

        return redirect('/')

    return render(request, 'create_post.html')


@login_required
def like_post(request, post_id):
    post = get_object_or_404(Post, id=post_id)

    Like.objects.get_or_create(
        post=post,
        user=request.user
    )

    return redirect('/')
