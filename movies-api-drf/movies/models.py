from django.conf import settings
from django.db import models

__all__ = ["Movie", "StreamingChannel"]


# Create your models here.

class StreamingChannel(models.Model):
    name = models.CharField(max_length=250)

    def __str__(self):
        return self.name

class Movie(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
    )
    title = models.CharField(max_length=250)
    subtitle = models.CharField(
        max_length=250,
        blank=True,
        default="",
    )
    director = models.CharField(max_length=100)
    description = models.CharField(max_length=1000)
    streaming_channels = models.ManyToManyField(
        "StreamingChannel",
        blank=True,
        related_name="movies",
    )

    def __str__(self):
        return self.title


